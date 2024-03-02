import { IResolvers } from "@graphql-tools/utils";
import { JwkService } from "@module/infra";
import "@tsed/typegraphql";
import { Context, ContextFunction } from "apollo-server-core";
import { AuthChecker } from "type-graphql";

type ExpressContext = {
  req: Express.Request;
  res: Express.Response;
};

interface BaseContext extends Context {
  userId?: string;
}

type ValueOf<T> = T[keyof T];

export interface UseGraphqlOptions<C extends BaseContext = BaseContext> {
  path?: string;
  playground?: boolean;
  resolvers: ValueOf<IResolvers>;
  authChecker?: AuthChecker<C>;
  jwtVerifyOptions?: {
    issuer: string;
    audience?: string;
  };
  context?: ContextFunction<ExpressContext, C>;
}

export const useGraphql = <C extends BaseContext = BaseContext>(
  path: string,
  {
    playground = true,
    resolvers,
    authChecker,
    jwtVerifyOptions,
    context: moreContext,
  }: UseGraphqlOptions<C>,
): Partial<TsED.Configuration> => {
  return {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    typegraphql: {
      [path]: {
        path: `/${path}`,
        playground,
        resolvers,
        context: async ({ req, res }) => {
          if (jwtVerifyOptions) {
            const token = req.headers.authorization?.split(" ")[1];
            const service = new JwkService(jwtVerifyOptions.issuer);
            await service.init();

            const { payload } = await service.verify(token, {
              audience: jwtVerifyOptions.audience,
            });

            return { userId: payload.sub, ...moreContext?.({ req, res }) };
          }
          return moreContext?.({ req, res });
        },
        buildSchemaOptions: {
          authMode: "error",
          authChecker,
        },
      },
    },
  };
};
