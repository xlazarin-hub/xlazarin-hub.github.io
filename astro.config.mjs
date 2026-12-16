import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lucastuzza.dev',
  trailingSlash: 'always',
  image: { domains: ['static.wixstatic.com'] }
});
