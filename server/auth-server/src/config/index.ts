import { InteractionsController } from "@auth/http/controllers";
import { AccountService, ClientService } from "@auth/http/services";
import { configure, requireDomain } from "@module/infra";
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
import { authMikro } from "./mikro-orm";

const pkg = JSON.parse(readFileSync("./package.json", { encoding: "utf8" }));

const domainAuth = requireDomain("@domain/auth");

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
        connectionString: envs.REDIS_URL ?? "redis://localhost:6379/0",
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
  useVite({ package: require.resolve("@auth/web") }),
  useOidc({
    interactionControllers: InteractionsController,
    services: {
      accounts: AccountService,
      clients: ClientService,
    },
    entities: domainAuth.entities,
  }),
  useMikroOrm({
    default: authMikro,
  }),
);
