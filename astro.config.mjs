import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

import { SITE } from './src/data/site.ts';

export default defineConfig({
  site: SITE.url,
  integrations: [tailwind()],
  output: 'static',
  adapter: vercel(),
});
