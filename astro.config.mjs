// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bharosascheme.online',
  // Astro 5 applies its slash rule to parameterized .xml and .txt routes in dev.
  // Accept both forms locally while publishing directory-style canonical URLs.
  trailingSlash: process.env.NODE_ENV === 'development' ? 'ignore' : 'always',
  build: {
    inlineStylesheets: 'auto',
    format: 'directory'
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    server: {
      warmup: {
        ssrFiles: [
          './src/pages/index.astro',
          './src/pages/en/index.astro',
          './src/pages/eligibility.astro',
          './src/pages/en/eligibility.astro',
          './src/pages/benefits.astro',
          './src/pages/how-to-apply.astro'
        ]
      }
    }
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' }
});
