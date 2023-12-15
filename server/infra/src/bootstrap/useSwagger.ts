import { SwaggerOS3Settings } from "@tsed/swagger";

export interface SwaggerConfiguration {
  enabled?: boolean;
  path: string;
  baseSpec?: SwaggerOS3Settings["spec"];
  viewPath?: string;
  staticRoot?: string;
}

export const useSwagger = (
  config: SwaggerConfiguration = {
    enabled: true,
    path: "/docs",
    baseSpec: { openapi: "3.0.1" },
  },
): Partial<TsED.Configuration> => {
  const setting: SwaggerOS3Settings = {
    path: config.path,
    specVersion: "3.0.1",
    spec: {
      openapi: "3.0.1",
      ...config.baseSpec,
    },
  };
  const statics = config.staticRoot
    ? { [config.path]: [{ root: config.staticRoot }] }
    : {};
  if (config.viewPath) {
    setting.viewPath = config.viewPath;
  }
  return {
    swagger: [setting],
    statics: statics,
  };
};
