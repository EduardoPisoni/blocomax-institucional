// @ts-check
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

export default defineConfig({
  site: 'https://blocomax-institucional.web.app',
  integrations: [vue()],
  // CSS embutido no HTML: evita requisições que bloqueiam a primeira pintura.
  build: { inlineStylesheets: 'always' },
});
