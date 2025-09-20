import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// Use process.cwd() for the project root directory in Vite config
const __dirname = process.cwd();

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@fdorantesm/react-skill-icons": resolve(
        __dirname,
        "node_modules/@fdorantesm/react-skill-icons/dist/index.js"
      ),
    },
  },
});
