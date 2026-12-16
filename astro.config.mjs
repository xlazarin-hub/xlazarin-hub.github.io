import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://xlazarin-hub.github.io',
  trailingSlash: 'always',
  image: { domains: ['static.wixstatic.com'] }
});
