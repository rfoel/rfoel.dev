import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  // Gerados pelo SST a cada sst dev/deploy, no formato dele
  fmt: { ignorePatterns: ["**/sst-env.d.ts"] },
  lint: { options: { typeAware: true, typeCheck: true } },
});
