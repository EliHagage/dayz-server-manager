// Remove only the retired manager adapter, never official Expansion mods.
export function isLegacyExpansionAdapter(value: string): boolean {
    const normalized = value.trim().replace(/^["']+|["']+$/g, '').replace(/\\/g, '/').replace(/\/+$/, '');
    return normalized.split('/').pop()?.toLowerCase() === '@dayzservermanagerexpansion';
}
export function removeLegacyExpansionArgs(args: string[]): string[] {
    const result: string[] = [];
    for (const arg of args) {
        const match = /^(-(?:server)?mod=)(.*)$/i.exec(arg);
        if (!match) {
            result.push(arg);
            continue;
        }
        const raw = match[2];
        const quote = (raw.startsWith('"') && raw.endsWith('"') && raw.slice(1, -1).indexOf('"') < 0) ? '"' : '';
        const list = quote ? raw.slice(1, -1) : raw;
        const kept = list.split(';').filter((entry) => !isLegacyExpansionAdapter(entry));
        if (!kept.some((entry) => entry.trim())) continue;
        result.push(match[1] + quote + kept.join(';') + quote);
    }
    return result;
}
