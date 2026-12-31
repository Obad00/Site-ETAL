// La vente d'essai. Mêmes règles que l'app : boutik/src/lib/money.ts et currency.ts.
export interface Product { id: string; name: string; per: string; unit: string; price: number }

export const PRODUCTS: Product[] = [
  { id: 'riz', name: 'Riz', per: 'le kilo', unit: 'kg', price: 450 },
  { id: 'huile', name: 'Huile', per: 'le litre', unit: 'L', price: 1200 },
  { id: 'sucre', name: 'Sucre', per: 'le kilo', unit: 'kg', price: 600 },
  { id: 'savon', name: 'Savon', per: 'la pièce', unit: '', price: 350 },
  { id: 'lait', name: 'Lait caillé', per: 'le sachet', unit: '', price: 200 },
  { id: 'eau', name: 'Eau', per: 'la bouteille', unit: '', price: 400 },
];

/** Le ticket affiché quand JavaScript est absent. */
export const SAMPLE: Record<string, number> = { riz: 1, huile: 1, sucre: 1, savon: 1 };

/** Prix de la ligne, arrondi au franc, en centièmes entiers. */
export const lineTotal = (price: number, quantity: number) =>
  Math.floor((Math.round(price * 100) * Math.round(quantity * 100) + 5000) / 10000);

/** L'espace fine n'existe pas dans la police des titres : espace insécable normale. */
export const format = (amount: number) => Math.round(amount).toLocaleString('fr-FR').replace(/\s/g, '\u00a0');

export function receipt(cart: Record<string, number>) {
  const lines = PRODUCTS.filter((p) => cart[p.id] > 0).map((p) => ({
    name: p.name,
    detail: `${cart[p.id]}${p.unit && `\u00a0${p.unit}`} × ${format(p.price)}`,
    total: lineTotal(p.price, cart[p.id]),
  }));
  return { lines, total: lines.reduce((sum, l) => sum + l.total, 0) };
}
