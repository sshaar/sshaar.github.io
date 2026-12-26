import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import rehypeSlug from 'rehype-slug';
import { legacyRedirects } from './src/data/legacyRedirects.mjs';

const SITE = 'https://sshaar.github.io';
const legacyUrls = new Set(Object.keys(legacyRedirects).map((p) => `${SITE}/${p}/`));

export default defineConfig({
  site: SITE,
  integrations: [
    react(),
    mdx(),
    tailwind({ applyBaseStyles: false }),
    sitemap({ filter: (page) => !legacyUrls.has(page) }),
  ],
  markdown: {
    rehypePlugins: [rehypeSlug],
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
