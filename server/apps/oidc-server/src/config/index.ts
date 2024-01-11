import { configure, requireDomain } from "@module/infra";
import {
  useDomain,
  useExpressMiddlewares,
  useMikroOrm,
  useRedis,
  useSwagger,
} from "@module/infra/bootstrap";
import { useOidc } from "@module/oidc";
import { useVite } from "@module/vite-remix";
import {
  CustomerController,
  InteractionsController,
} from "@rest/oidc/controllers";
import { OidcAdapter } from "@rest/oidc/services";
import { readFileSync } from "fs";
import { envs, isProduction } from "./envs";
import { oidcDb } from "./mikro-orm";

const pkg = JSON.parse(readFileSync("./package.json", { encoding: "utf8" }));

export const config: Partial<TsED.Configuration> = configure(
  {
    envs: envs,
    version: pkg.version,
    disableComponentsScan: true,
    exclude: ["**/*.spec.ts"],
    mount: {
      "/api": [CustomerController],
    },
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
  useVite({ package: require.resolve("@web/oidc") }),
  useOidc({
    Adapter: OidcAdapter,
    controller: InteractionsController,
  }),
  useMikroOrm({
    default: oidcDb,
  }),
  useDomain({ domains: [requireDomain("@domain/oidc")] }),
);
