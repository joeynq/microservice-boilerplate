import { InteractionsController } from "@oidc/rest/controllers";
import { AccountService, ClientService } from "@oidc/rest/services";
import { configure, requireDomain } from "@module/infra";
import {
  useExpressMiddlewares,
  useMikroOrm,
  useRedis,
  useSwagger,
} from "@module/infra/bootstrap";
import { readFileSync } from "fs";
import { envs, isProduction } from "./envs";
import { oidcDb } from "./mikro-orm";
import { useVite } from "../../../remix/src";
import { useOidc } from "@module/oidc";

const pkg = JSON.parse(readFileSync("./package.json", { encoding: "utf8" }));

const domainAuth = requireDomain("@domain/oidc");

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
  useVite({ package: require.resolve("@oidc/web") }),
  useOidc({
    interactionControllers: InteractionsController,
    services: {
      accounts: AccountService,
      clients: ClientService,
    },
    entities: domainAuth.entities,
  }),
  useMikroOrm({
    default: oidcDb,
  }),
);
