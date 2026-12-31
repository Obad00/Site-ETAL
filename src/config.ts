// Tout ce qui peut changer est ici, et seulement ici.
// `npm run ready` rappelle ce qui reste à compléter (domaine, vrai prix).
export const SITE = {
  name: 'ETAL',
  tagline: 'Ta boutique, bien tenue.',
  description: 'Ventes, stock, caisse et crédits clients de ta boutique de quartier, depuis ton téléphone.',

  /** Adresse du site, sans https:// ni barre oblique. Sert à l'aperçu dans WhatsApp. */
  domain: 'site-etal.vercel.app',
  /** false : Google ne garde pas les pages. À passer à true avec le domaine définitif. */
  indexed: false,
  /** Adresse actuelle de l'app. Changera avec le domaine définitif. */
  appUrl: 'https://boutik-orcin.vercel.app',
  /** Par exemple '5 000 F par mois'. Sans chiffre, l'étiquette dit « Écris-nous pour le prix ». */
  price: '',

  /** Format international, avec les espaces à afficher. */
  phone: '+221 77 142 52 49',
  email: 'adamafalloudabo@gmail.com',

  /** Fichier vidéo dans public/, par exemple '/video.mp4'. Vide : la section n'existe pas. */
  video: '',

  /** Nom utilisé au quotidien, affiché en pied de page. */
  company: 'SANKORA HAUSS',
  /** Informations légales, affichées sur les deux pages légales. */
  publisher: 'Adama DABO, entreprise individuelle',
  tradeName: 'SANKORA YAYE HAUSSE GROUP',
  tradeNameShort: 'SYH GROUP',
  director: 'Adama DABO',
  ninea: '013541950',
  rccm: 'SN.DKR.2026.A.44908',
  address: 'Ouakam Cité Batrain, Dakar, Sénégal',
  /** Adresse lue sur https://vercel.com/legal/privacy-notice le 31 décembre 2026. */
  host: 'Vercel Inc.',
  hostAddress: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis',
  retention: 'Nous te l’indiquons par écrit avant de créer ta boutique.',
};

export const siteUrl = SITE.domain ? `https://${SITE.domain}` : undefined;
export const hasPrice = /\d/.test(SITE.price);

const digits = SITE.phone.replace(/\D/g, '');
export const telUrl = `tel:+${digits}`;
export const whatsappUrl = (text: string) => `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
