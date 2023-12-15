import { Configuration } from "@tsed/di";
import { deepMerge } from "@tsed/core";

export const configure = (
  baseConfig: Partial<Configuration>,
  ...config: Partial<Configuration>[]
) => {
  return config.reduce<Partial<Configuration>>((acc, curr) => {
    return deepMerge(acc, curr);
  }, baseConfig);
};
