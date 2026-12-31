// Tout ce qui peut changer est ici, et seulement ici.
// Les valeurs entre crochets restent à compléter : `npm run ready` les signale.
export const SITE = {
  name: 'ETAL',
  tagline: 'Ta boutique, bien tenue.',
  description: 'Ventes, stock, caisse et crédits clients de ta boutique de quartier, depuis ton téléphone.',

  /** Sans https:// ni barre oblique. Exemple : exemple.com */
  domain: '[DOMAINE À COMPLÉTER]',
  /** Adresse actuelle de l'app. Deviendra https://app.[DOMAINE]. */
  appUrl: 'https://boutik-orcin.vercel.app',
  price: '[PRIX À COMPLÉTER]',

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
  host: '[HÉBERGEUR]',
  retention: '[DURÉE À COMPLÉTER]',
};

export const domainReady = !SITE.domain.startsWith('[');
export const siteUrl = domainReady ? `https://${SITE.domain}` : undefined;

const digits = SITE.phone.replace(/\D/g, '');
export const telUrl = `tel:+${digits}`;
export const whatsappUrl = (text: string) => `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
