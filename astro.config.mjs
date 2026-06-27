import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://your-domain.com", // update when you have a domain
  vite: {
    plugins: [tailwindcss()],
  },
});
