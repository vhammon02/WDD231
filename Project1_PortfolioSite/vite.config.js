import { resolve } from "node:path";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: resolve(projectRoot, "index.html"),
        about: resolve(projectRoot, "pages/about.html"),
        contact: resolve(projectRoot, "pages/contact.html"),
        openshelf: resolve(projectRoot, "pages/openshelf.html"),
        sandbox: resolve(projectRoot, "pages/sandbox.html"),
      },
    },
  },
});
