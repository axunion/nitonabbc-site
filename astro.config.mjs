import sitemap from "@astrojs/sitemap";
import { defineConfig, passthroughImageService } from "astro/config";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://nitonabbc.org",
  integrations: [sitemap(), icon()],
  image: {
    service: passthroughImageService(),
  },
});
