import { unstable_vitePlugin as remix } from "@remix-run/dev";
import { installGlobals } from "@remix-run/node";
import { resolve } from "path";
import { UserConfig } from "vite";
import svgr from "vite-plugin-svgr";

installGlobals();

const config: UserConfig = {
  resolve: {
    alias: {
      "~": resolve(__dirname, "src"),
    },
  },
  define: {
    "process.env": {},
  },
  plugins: [
    svgr(),
    remix({
      appDirectory: "src",
    }),
  ],
};

export default config;
