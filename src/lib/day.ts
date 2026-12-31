// Les chiffres de l'histoire, écrits une seule fois. Le cahier (section 2) et la journée (section 3) se suivent.
import { PRODUCTS, SAMPLE, receipt } from './sale';

/** Le cahier. Une dette barrée est déjà payée : elle ne passe pas dans le téléphone. */
export const DEBTS = [
  { name: 'Modou', amount: 1500, paid: true },
  { name: 'Awa', amount: 2000, paid: true },
  { name: 'Fatou', amount: 750, paid: false },
  { name: 'Ibou', amount: 3200, paid: false },
];
export const OPEN = DEBTS.filter((d) => !d.paid);
export const OPEN_TOTAL = OPEN.reduce((sum, d) => sum + d.amount, 0);

export const FLOAT = 10000;
export const NOON = receipt(SAMPLE);
/** 17 h : Fatou prend 2 kg de riz et 1 kg de sucre, à crédit. */
export const CREDIT_CART: Record<string, number> = { riz: 2, sucre: 1 };
export const CREDIT = receipt(CREDIT_CART).total;
export const FATOU_BEFORE = DEBTS[2].amount;
export const FATOU_AFTER = FATOU_BEFORE + CREDIT;
export const CREDITS_AFTER = OPEN_TOTAL + CREDIT;
export const BALANCE = FLOAT + NOON.total;

const morning: Record<string, number> = { riz: 40, huile: 24, sucre: 40, savon: 30 };
export const STOCK = Object.entries(morning).map(([id, start]) => {
  const p = PRODUCTS.find((x) => x.id === id)!;
  return { id, name: p.name, unit: p.unit, start, noon: start - (SAMPLE[id] ?? 0) };
});

/** Le tiroir du soir : billets et pièces qui existent, et qui font exactement le solde. */
export const DRAWER = { notes: [5000, 5000], coins: [500, 500, 500, 500, 500, 100] };
const counted = [...DRAWER.notes, ...DRAWER.coins].reduce((a, b) => a + b, 0);
if (counted !== BALANCE) throw new Error(`Le tiroir (${counted}) et la caisse (${BALANCE}) ne sont pas égaux.`);
