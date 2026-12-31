// Rappelle ce qui reste à compléter dans src/config.ts. N'arrête jamais le build.
import { NO_PRICE, SITE, domainReady } from '../src/config.ts';

const missing = [];
if (!domainReady) missing.push('domain : adresse du site. En attendant, Google ne garde pas les pages.');
if (SITE.price === NO_PRICE) missing.push(`price : vrai prix. En attendant, le site affiche « ${NO_PRICE} ».`);
for (const [key, value] of Object.entries(SITE)) if (/\[.*\]/.test(value)) missing.push(`${key} : ${value}`);

console.log(missing.length ? `À compléter dans src/config.ts :\n- ${missing.join('\n- ')}` : 'Tout est rempli.');
