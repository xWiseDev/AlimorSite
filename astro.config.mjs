import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://alimor.app',
  base: '/',
  integrations: [
    tailwind(),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      // /terms/ is a meta-refresh redirect to Apple's standard EULA — keep it out of the sitemap
      // The old IBS trigger foods page only redirects to the new article - keep it out too
      filter: (page) =>
        !page.includes('/terms') && !page.includes('/blog/identify-ibs-trigger-foods-food-diary'),
    })
  ],
  build: {
    assets: '_assets'
  }
});
