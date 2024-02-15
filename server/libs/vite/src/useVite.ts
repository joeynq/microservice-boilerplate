import { ViteConfig } from "./interfaces/ViteConfig";

export const useVite = (
  options: ViteConfig = {},
): Partial<TsED.Configuration> => {
  return {
    vite: options,
  };
};
