import { configure, requireDomain } from "@module/infra";
import {
  useDomain,
  useMikroOrm,
  useRedis,
  useSwagger,
} from "@module/infra/bootstrap";
import { useOidc } from "@module/oidc";
import {
  CustomerController,
  InteractionsController,
} from "@rest/oidc/controllers";
import {
  OidcAccountService,
  OidcAdapter,
  OidcResourceService,
} from "@rest/oidc/services";
import { readFileSync } from "fs";
import { envs, isProduction } from "./envs";
import { oidcDb } from "./mikro-orm";
import { dirname } from "path";

const pkg = JSON.parse(readFileSync("./package.json", { encoding: "utf8" }));

export const config: Partial<TsED.Configuration> = configure(
  {
    envs: envs,
    version: pkg.version,
    disableComponentsScan: true,
    exclude: ["**/*.spec.ts"],
    mount: {
      "/admin": [CustomerController],
    },
    vite: {
      root: dirname(require.resolve("@web/oidc")),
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
  useOidc({
    Adapter: OidcAdapter,
    controller: InteractionsController,
    resourceService: OidcResourceService,
    accountService: OidcAccountService,
  }),
  useMikroOrm({
    default: oidcDb,
  }),
  useDomain({ domains: [requireDomain("@domain/oidc")] }),
);
