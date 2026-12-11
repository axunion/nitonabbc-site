import sitemap from "@astrojs/sitemap";
import { defineConfig, passthroughImageService } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://nitonabbc.org",
  integrations: [sitemap()],
  image: {
    service: passthroughImageService(),
  },
});
