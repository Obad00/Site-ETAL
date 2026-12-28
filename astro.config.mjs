import { defineConfig } from 'astro/config';
import { siteUrl } from './src/config.ts';

export default defineConfig({
  site: siteUrl,
  devToolbar: { enabled: false },
  // Une seule requête de moins sur un réseau lent : le style est dans la page.
  build: { inlineStylesheets: 'always' },
});
