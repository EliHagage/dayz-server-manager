import { expect } from '../expect';
import { isLegacyExpansionAdapter, removeLegacyExpansionArgs } from '../../src/util/legacy-expansion';
describe('R5.2 legacy Expansion adapter protection', () => {
    it('removes only the retired manager adapter', () => {
        expect(removeLegacyExpansionArgs([
            '-mod=@DayZ-Expansion;@DayZServerManagerExpansion;@CF',
            '-servermod=@DayZServerManager;@DayZServerManagerExpansion;@DayZ-Expansion-Vehicles',
            '-port=2302',
        ])).to.deep.equal(['-mod=@DayZ-Expansion;@CF', '-servermod=@DayZServerManager;@DayZ-Expansion-Vehicles', '-port=2302']);
    });
    it('handles old absolute paths, quoted lists and case variants', () => {
        expect(removeLegacyExpansionArgs([
            '-SERVERMOD="C:\\DayZ Server\\@DAYZSERVERMANAGEREXPANSION;@CF"',
            '-mod="@DayZServerManagerExpansion"',
            '-mod=/srv/dayz/@DayZServerManagerExpansion/',
        ])).to.deep.equal(['-SERVERMOD="@CF"']);
    });
    it('preserves unrelated mod names and arguments', () => {
        const args = ['-mod="@DayZ-Expansion;@OtherExpansion"', '-servermod=@DayZServerManager', '-config=server.cfg'];
        expect(removeLegacyExpansionArgs(args)).to.deep.equal(args);
        expect(isLegacyExpansionAdapter('@DayZServerManagerExpansionCustom')).to.equal(false);
    });
});
