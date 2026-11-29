// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from https://akuma-phawx.github.io/portfolio/
// Using a custom domain later? Set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://akuma-phawx.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
