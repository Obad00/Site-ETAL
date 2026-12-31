// Rappelle ce qui reste à compléter dans src/config.ts. N'arrête jamais le build.
import { SITE, hasPrice } from '../src/config.ts';

const missing = [];
if (!SITE.indexed) missing.push(`domain : domaine définitif (aujourd'hui « ${SITE.domain} »), puis indexed : true. En attendant, Google ne garde pas les pages.`);
if (!hasPrice) missing.push('price : vrai prix. En attendant, l’étiquette dit « Écris-nous pour le prix ».');
for (const [key, value] of Object.entries(SITE)) if (/\[.*\]/.test(value)) missing.push(`${key} : ${value}`);

console.log(missing.length ? `À compléter dans src/config.ts :\n- ${missing.join('\n- ')}` : 'Tout est rempli.');
