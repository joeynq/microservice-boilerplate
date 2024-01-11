export type MiddlewareConfiguration = Partial<
  TsED.Configuration["middlewares"]
>;

const defaultMiddlewares: MiddlewareConfiguration = [
  "cors",
  "cookie-parser",
  "method-override",
  "json-parser",
  { use: "urlencoded-parser", options: { extended: true } },
];

export const useExpressMiddlewares = (
  config: MiddlewareConfiguration = [],
  override = false,
): Partial<TsED.Configuration> => {
  const middlewares = override ? config : [...defaultMiddlewares, ...config];
  return {
    middlewares,
  };
};
