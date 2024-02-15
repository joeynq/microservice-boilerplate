import "@tsed/typegraphql";
import * as resolvers from "@graphql/wip/resolvers";

const isProduction = process.env.NODE_ENV === "production";

export const typegraphql: TsED.Configuration["typegraphql"] = {
  default: {
    path: "/graphql",
    playground: !isProduction,
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    resolvers: Object.values(resolvers),
  },
};
