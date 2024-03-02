import * as resolvers from "@graphql/wip/resolvers";
import { UseGraphqlOptions } from "@module/graphql";

const isProduction = process.env.NODE_ENV === "production";

export const typegraphql: UseGraphqlOptions = {
  playground: !isProduction,
  resolvers: Object.values(resolvers),
  jwtVerifyOptions: {
    issuer: process.env.TOKEN_ISSUER as string,
    audience: process.env.BASE_URL as string,
  },
  authChecker: ({ context }) => {
    console.log("context", JSON.stringify(context));
    return true;
  },
};
