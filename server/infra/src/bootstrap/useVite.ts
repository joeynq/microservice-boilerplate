import "@tsed/vite-ssr-plugin";
import { dirname } from "node:path";

export interface ViteConfig {
  package: string;
}

export const useVite = (config: ViteConfig): Partial<TsED.Configuration> => {
  return {
    vite: {
      root: dirname(config.package),
    },
  };
};
