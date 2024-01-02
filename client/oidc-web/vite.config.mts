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
  },
  ssr: {
    // Add npm packages containing invalid code here
    noExternal: ["uniforms", "uniforms-bridge-json-schema"],
  },
  plugins: [
    remix({
      appDirectory: "src",
    }),
  ],
};

export default config;
