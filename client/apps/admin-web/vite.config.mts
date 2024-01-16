import { unstable_vitePlugin as remix } from "@remix-run/dev";
import { installGlobals } from "@remix-run/node";
import { resolve } from "path";
import { UserConfig } from "vite";

installGlobals();

const config: UserConfig = {
  resolve: {
    alias: {
      "~": resolve(__dirname, "src"),
    },
  },
  define: {
    "process.env": {},
    global: "window",
  },
  plugins: [
    remix({
      appDirectory: "src",
      publicPath: "public",
    }),
  ],
};

export default config;
