// Bloque la mise en ligne tant qu'une valeur reste à compléter.
import { readFileSync } from 'node:fs';

const missing = [...readFileSync(new URL('../src/config.ts', import.meta.url), 'utf8').matchAll(/^\s*(\w+): '(\[[^\]]+\])'/gm)];
for (const [, key, value] of missing) console.log(`À compléter dans src/config.ts : ${key} ${value}`);
if (missing.length) process.exit(1);
console.log('Tout est rempli.');
