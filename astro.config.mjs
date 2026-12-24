import { defineConfig } from 'astro/config';

// BASE_PATH lets the same source build for the github.io project-page preview
// (BASE_PATH=/cane-capital/) or for the apex domain at go-live (BASE_PATH=/).
const base = process.env.BASE_PATH || '/';
const site = process.env.SITE_URL || 'https://cane.capital';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
