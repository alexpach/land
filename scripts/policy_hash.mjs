import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// A change to the shared planner revises both Astra policies. Older
// snapshots have self-contained strategies and retain their original hashes.
export function policyHash(root, id) {
    const game = root + '/src/game/';
    const source = readFileSync(game + 'bots/' + id + '.js');
    const hash = createHash('sha256').update(source);
    if (source.includes('../AstraSearch.js')) {
        hash.update('\0AstraSearch.js\0').update(readFileSync(game + 'AstraSearch.js'));
    }
    return hash.digest('hex');
}
