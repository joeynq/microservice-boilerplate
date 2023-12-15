import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { AccountService, ClientService } from "@auth/http/services";
import { InteractionsController } from "@auth/http/controllers";
import { configure } from "@module/infra";
import {
  useExpressMiddlewares,
  useMikroOrm,
  useOidc,
  useRedis,
  useSwagger,
  useVite,
} from "@module/infra/bootstrap";
import { readFileSync } from "fs";
import { envs, isProduction } from "./envs";

const pkg = JSON.parse(readFileSync("./package.json", { encoding: "utf8" }));

export const config: Partial<TsED.Configuration> = configure(
  {
    envs: envs,
    version: pkg.version,
    disableComponentsScan: true,
    exclude: ["**/*.spec.ts"],
  },
  useRedis(
    {
      default: {
        host: "localhost",
        port: 6379,
        db: 0,
      },
    },
    {
      ttl: 300,
    },
  ),
  useSwagger({
    path: "/docs",
    enabled: !isProduction,
  }),
  useExpressMiddlewares(),
  useMikroOrm({
    default: {
      domain: require("@domain/auth"),
      dbName: "auth",
      host: "localhost",
      user: "postgres",
      password: "postgres",
      driver: PostgreSqlDriver,
    },
  }),
  useVite({ package: require.resolve("@auth/web") }),
  useOidc({
    interactionControllers: InteractionsController,
    services: {
      accounts: AccountService,
      clients: ClientService,
    },
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    entities: require("@domain/auth").entities.reduce(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (acc: any, entity: any) => ({
        ...acc,
        [entity.name]: entity,
      }),
      {} as Record<string, never>,
    ),
  }),
);
