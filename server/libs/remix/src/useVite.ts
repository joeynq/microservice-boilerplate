import { dirname } from "node:path";

export interface CustomViteConfig {
  package: string;
}

export const useVite = (
  config: CustomViteConfig,
): Partial<TsED.Configuration> => {
  return {
    vite: {
      root: dirname(config.package),
    },
  };
};
