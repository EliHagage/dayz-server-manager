import { Manager } from '../control/manager';
import { Processes } from '../services/processes';
import { LogLevel } from '../util/logger';
import { ServerState } from '../types/monitor';
import { IStatefulService } from '../types/service';
import { inject, injectable, singleton } from 'tsyringe';
import { LoggerFactory } from './loggerfactory';
import { FSAPI, InjectionTokens } from '../util/apis';
import { EventBus } from '../control/event-bus';
import { InternalEventTypes } from '../types/events';
import { ServerStarter } from './server-starter';
import { ServerDetector } from './server-detector';
import { Paths } from './paths';
import * as path from 'path';

export type ServerStateListener = (state: ServerState) => any;

@singleton()
@injectable()
export class Monitor extends IStatefulService {

    public loopInterval = 500;
    private tickRunning = false;
    private lastTick = 0;
    private shutdownDeadline = 0;
    private pendingTick?: Promise<void>;

    public restartLock: boolean = false;
    private initialStart: boolean = true;

    // cached path to server lock file
    private lockPath: string;

    // saved for determining server stuck state
    private lastServerUsages: number[] = [];

    private $internalServerState: ServerState = ServerState.STOPPED;

    public constructor(
        loggerFactory: LoggerFactory,
        private manager: Manager,
        private eventBus: EventBus,
        private processes: Processes,
        private serverStarter: ServerStarter,
        private serverDetector: ServerDetector,
        private paths: Paths,
        @inject(InjectionTokens.fs) private fs: FSAPI,
    ) {
        super(loggerFactory.createLogger('Monitor'));

        if (process.argv.includes('--start-locked')) {
            this.restartLock = true;
        }
    }

    private get internalServerState(): ServerState {
        return this.$internalServerState;
    }

    private set internalServerState(state: ServerState) {
        if (this.$internalServerState === state) return;

        // Preserve STOPPING only while a graceful shutdown is pending.
        if (state === ServerState.STARTED && this.$internalServerState === ServerState.STOPPING
            && Date.now() < this.shutdownDeadline) return;

        const previousState = this.$internalServerState;
        this.$internalServerState = state;
        this.eventBus.emit(
            InternalEventTypes.MONITOR_STATE_CHANGE,
            this.$internalServerState,
            previousState,
        );
    }

    public get serverState(): ServerState {
        return this.internalServerState;
    }

    public async killServer(force?: boolean): Promise<boolean> {
        const previous = this.internalServerState;
        if (previous === ServerState.STARTING || previous === ServerState.STARTED) {
            this.shutdownDeadline = Date.now() + 120000;
            this.internalServerState = ServerState.STOPPING;
        }
        try {
            const success = await this.serverStarter.killServer(force);
            if (success === false) {
                this.shutdownDeadline = 0;
                if (this.internalServerState === ServerState.STOPPING) this.internalServerState = previous;
            }
            return success;
        } catch (e) {
            this.shutdownDeadline = 0;
            if (this.internalServerState === ServerState.STOPPING) this.internalServerState = previous;
            throw e;
        }
    }

    public async start(): Promise<void> {
        if (this.timers.getTimer('tick')) return; // already started

        this.lockPath = path.join(this.paths.cwd(), 'SERVER_LOCK');

        this.lastTick = 0;
        this.tickRunning = false;
        this.timers.addInterval(
            'tick',
            () => {
                if (this.tickRunning) {
                    return;
                }
                if (
                    (new Date().valueOf() - this.lastTick)
                        > this.manager.config.serverProcessPollIntervall
                ) {
                    this.tickRunning = true;
                    const cb = (): void => {
                        this.tickRunning = false;

                        // set lsat tick time (might be edited by tick itself)
                        this.lastTick = Math.max(
                            this.lastTick,
                            new Date().valueOf(),
                        );
                    };
                    this.pendingTick = this.tick().then(cb, cb);
                }
            },
            this.loopInterval,
        );
        this.log.log(LogLevel.IMPORTANT, 'Starting to watch server');
    }

    public async stop(): Promise<void> {
        if (!this.timers.getTimer('tick')) return;
        this.timers.removeAllTimers();
        // Other services own their listeners; retain them across config reloads.
        await this.pendingTick;
        this.log.log(LogLevel.IMPORTANT, 'Stoping to watch server');
    }

    private async tick(): Promise<void> {
        if (this.manager.config.disableServerMonitoring) {
            return;
        }

        try {
            let needsRestart = true;

            // User locked the server manually
            if (needsRestart && this.manager.config.lockServerRestart) {
                if (!this.manager.config.disableServerLockLogs) {
                    this.log.log(LogLevel.IMPORTANT, 'Detected server lock in config. Skipping server check');
                }
                needsRestart = false;
            }

            // User locked the server manually via file
            if (needsRestart && this.fs.existsSync(this.lockPath)) {
                if (!this.manager.config.disableServerLockLogs) {
                    this.log.log(LogLevel.IMPORTANT, 'Detected manual server lockfile. Skipping server check');
                }
                needsRestart = false;
            }

            // restart locked
            if (needsRestart && this.restartLock) {
                if (!this.manager.config.disableServerLockLogs) {
                    this.log.log(LogLevel.IMPORTANT, 'Detected server restart lock state. Skipping server check');
                }
                needsRestart = false;
            }

            // server running
            if (await this.serverDetector.isServerRunning()) {
                needsRestart = false;
                this.initialStart = false;
                this.log.log(LogLevel.INFO, 'Server running...');
                if (this.internalServerState === ServerState.STOPPING && Date.now() >= this.shutdownDeadline) {
                    this.log.log(LogLevel.WARN, 'Graceful shutdown timed out; server remains running. No forced kill performed.');
                }
                this.internalServerState = ServerState.STARTED;
            } else {
                this.shutdownDeadline = 0;
                this.internalServerState = ServerState.STOPPED;
            }

            if (needsRestart) {
                this.log.log(LogLevel.IMPORTANT, 'Server not found. Starting...');
                this.internalServerState = ServerState.STARTING;
                if (!await this.serverStarter.startServer(this.initialStart)) {
                    throw new Error('Server process failed to start');
                }
                this.log.log(LogLevel.IMPORTANT, 'Server start initiated...');
                this.lastServerUsages = [];
                this.initialStart = false;

                // give the server a minute to start up
                this.skipLoop(60000);
            } else if (!this.manager.config.disableStuckCheck) {
                await this.checkPossibleStuckState();
            }
        } catch (e) {
            this.log.log(LogLevel.ERROR, 'Error during server monitor loop', e);
            // Do not hammer SteamCMD or repeatedly rewrite locked files.
            this.skipLoop(30000);
        }
    }

    public async checkPossibleStuckState(): Promise<boolean> {
        const processes = await this.serverDetector.getDayZProcesses();

        // no processes found, also means no process to be stuck
        if (!processes?.length) {
            this.lastServerUsages = [];
            return false;
        }

        if (this.lastServerUsages.length >= 5) {
            this.lastServerUsages.shift();
        }
        this.lastServerUsages.push(
            this.processes.getProcessCPUSpent(processes[0]),
        );

        if (this.lastServerUsages.length >= 5) {
            let avg = 0;
            for (const usage of this.lastServerUsages) {
                avg += usage;
            }
            avg /= this.lastServerUsages.length;
            this.log.log(LogLevel.DEBUG, `Dertermined server usage (avg, last 5): ${avg}, [${this.lastServerUsages.join(', ')}]`);
            // if the process spends very little cpu time, it probably got stuck
            if (this.lastServerUsages.every((x) => (Math.abs(avg - x) < 3))) {
                const msg = 'WARNING: Server possibly got stuck!';
                this.log.log(LogLevel.WARN, msg);
                this.eventBus.emit(
                    InternalEventTypes.DISCORD_MESSAGE,
                    {
                        type: 'admin',
                        message: msg,
                    },
                );
                return true;
            }
        }

        return false;
    }

    public skipLoop(forTime?: number): void {
        this.lastTick = new Date().valueOf() + (forTime ?? 30000);
    }

}

