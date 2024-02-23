import { TanStackRouterVite } from "@tanstack/router-vite-plugin";
import react from "@vitejs/plugin-react-swc";
import { resolve } from "path";
import { UserConfig } from "vite";
import svgr from "vite-plugin-svgr";

const config: UserConfig = {
  resolve: {
    alias: {
      "~": resolve(__dirname, "src"),
    },
  },
  define: {
    process: {},
    "process.env": process.env,
    global: "window",
  },
  plugins: [
    react(),
    svgr(),
    TanStackRouterVite({
      routesDirectory: __dirname + "/src/routes",
      quoteStyle: "double",
    }),
  ],
};

export default config;
