// SPDX-License-Identifier: Apache-2.0

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = 'https://tindr.konfidensiell.no';

export default defineConfig({
  site,
  output: 'static',
  integrations: [
    sitemap({
      serialize(item) {
        return {
          ...item,
          url: item.url === `${site}/` ? item.url : item.url.replace(/\/+$/, ''),
        };
      },
    }),
  ],
  devToolbar: { enabled: false },
});
