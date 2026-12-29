import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Fill this in once the site has an address, like 'https://example.com'. Shared links then show preview.png.
const SITE_ADDRESS = 'https://which-score-is-fair.michael-carlisle0413.workers.dev';
const linkPreview = {
  name: 'link-preview',
  transformIndexHtml: () => !SITE_ADDRESS ? [] : [
    { tag: 'meta', attrs: { property: 'og:url', content: SITE_ADDRESS } },
    { tag: 'meta', attrs: { property: 'og:image', content: `${SITE_ADDRESS}/preview.png` } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
  ],
};

export default defineConfig({ plugins: [react(), linkPreview], base: './' });
