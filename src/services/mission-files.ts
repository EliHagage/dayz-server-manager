import { Manager } from '../control/manager';
import { IService } from '../types/service';
import * as path from 'path';
import { HookTypeEnum } from '../config/config';
import { inject, injectable, singleton } from 'tsyringe';
import { LoggerFactory } from './loggerfactory';
import { Backups } from './backups';
import { Hooks } from './hooks';
import { FSAPI, InjectionTokens } from '../util/apis';
import { LogLevel } from '../util/logger';
import { Paths } from './paths';

@singleton()
@injectable()
export class MissionFiles extends IService {

    public constructor(
        loggerFactory: LoggerFactory,
        private manager: Manager,
        private backup: Backups,
        private hooks: Hooks,
        private paths: Paths,
        @inject(InjectionTokens.fs) private fs: FSAPI,
    ) {
        super(loggerFactory.createLogger('MissionFiles'));
    }

    public async getMissionPath(...subPath: string[]): Promise<string> {
        const missionPath = this.paths.resolve(
            this.manager.getServerPath(),
            'mpmissions',
            (await this.manager.getServerCfg()).Missions.DayZ.template,
        );
        return this.getCheckedPath(missionPath, ...(subPath || []));
    }

    public async getProfilePath(...subPath: string[]): Promise<string> {
        const profilePath = this.paths.resolve(
            this.manager.getProfilesPath(),
        );
        return this.getCheckedPath(profilePath, ...(subPath || []));
    }

    private async getCheckedPath(basePath: string, ...subPath: string[]): Promise<string> {
        if (!subPath?.length) {
            return basePath;
        }
        let normalizedSubPath = path.normalize(path.join(...subPath));
        if (normalizedSubPath.startsWith('/') || normalizedSubPath.startsWith('\\')) {
            normalizedSubPath = normalizedSubPath.slice(1);
        }
        if (!normalizedSubPath.length) {
            return basePath;
        }
        const totalPath = this.paths.resolve(basePath, normalizedSubPath);
        const relativePath = path.relative(basePath, totalPath);
        if (
            relativePath === '..' || relativePath.startsWith('..' + path.sep)
            || path.isAbsolute(relativePath)
            || totalPath.includes('\0')
        ) {
            this.log.log(LogLevel.WARN, `Detected potential path traversal attack! Requested path: "${totalPath}" evaluted from "${subPath.join('/')}"`);
            return undefined;
        }
        // Linux DayZ distributions often lowercase mission filenames.
        // Prefer the exact spelling, otherwise accept one unambiguous existing
        // match. Use the resolved spelling for writes too, avoiding duplicate XML.
        let resolved = basePath;
        for (const segment of relativePath.split(path.sep).filter(Boolean)) {
            let next = path.join(resolved, segment);
            if (!this.fs.existsSync(next) && this.fs.existsSync(resolved)) {
                const entries = await this.fs.promises.readdir(resolved);
                const matches = entries.filter((entry) => entry.toLowerCase() === segment.toLowerCase());
                if (matches.length > 1) {
                    throw new Error(`Ambiguous filename casing: ${segment}`);
                }
                if (matches.length === 1) next = path.join(resolved, matches[0]);
            }
            resolved = next;
        }
        return resolved;
    }

    private async readFile(filePath: string): Promise<string> {
        if (!filePath) {
            return null;
        }
        return String(await this.fs.promises.readFile(filePath, { encoding: 'utf-8' }));
    }

    public async readMissionFile(file: string): Promise<string> {
        const filePath = await this.getMissionPath(file);
        return this.readFile(filePath);
    }

    public async readProfileFile(file: string): Promise<string> {
        const filePath = await this.getProfilePath(file);
        return this.readFile(filePath);
    }

    private async readDir(dirPath: string): Promise<string[]> {
        if (!dirPath) {
            return [];
        }
        return (await (this.fs.promises.readdir(dirPath, { withFileTypes: true })))
            .map((x) => {
                if (x.isDirectory() && !x.name.endsWith('/')) {
                    return `${x.name}/`;
                }
                return x.name;
            });
    }

    public async readMissionDir(dir: string): Promise<string[]> {
        const dirPath = await this.getMissionPath(dir);
        return this.readDir(dirPath);
    }

    public async readProfileDir(dir: string): Promise<string[]> {
        const dirPath = await this.getProfilePath(dir);
        return this.readDir(dirPath);
    }

    private async writeFile(
        filePath: string,
        content: string,
        createBackup?: boolean,
    ): Promise<void> {
        if (!filePath || !content) {
            return;
        }
        if (createBackup) {
            await this.backup.createBackup();
        }
        await this.fs.promises.mkdir(path.dirname(filePath), { recursive: true });
        await this.fs.promises.writeFile(filePath, content);

        await this.hooks.executeHooks(HookTypeEnum.missionChanged);
    }

    public async writeMissionFile(
        file: string,
        content: string,
        createBackup?: boolean,
    ): Promise<void> {
        if (!file || !content) {
            return;
        }
        const filePath = await this.getMissionPath(file);
        return this.writeFile(filePath, content, createBackup);
    }

    public async writeProfileFile(
        file: string,
        content: string,
        createBackup?: boolean,
    ): Promise<void> {
        if (!file || !content) {
            return;
        }
        const filePath = await this.getProfilePath(file);
        return this.writeFile(filePath, content, createBackup);
    }

}
