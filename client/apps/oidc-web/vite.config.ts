import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import { TanStackRouterVite } from "@tanstack/router-vite-plugin";

export default defineConfig({
  plugins: [
    react(),
    svgr(),
    TanStackRouterVite({
      routesDirectory: __dirname + "/src/routes",
    }),
  ],
});
