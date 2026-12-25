import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    // Les tests portent sur le HTML réellement produit par `astro build` :
    // c'est exactement ce que reçoivent Google et les robots sociaux.
    globalSetup: ["./src/test/build-site.ts"],
    include: ["src/test/**/*.test.ts"],
  },
});
