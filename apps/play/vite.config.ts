import { defineConfig } from "vite-plus";

// 404.html: o que o CloudFront serve para um endereço que não existe (sst.config.ts)
export default defineConfig({
  build: { rolldownOptions: { input: ["index.html", "404.html"] } },
});
