import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://aleyjota.netlify.app',
  integrations: [
    tailwind({
      config: {
        applyBaseStyles: true,
      },
    }),
  ],
});
