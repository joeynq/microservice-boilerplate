import { configure, requireDomain } from "@module/infra";
import {
  useDomain,
  useMikroOrm,
  useRedis,
  useSwagger,
} from "@module/infra/bootstrap";
import { useOidc } from "@module/oidc";
import { useVite } from "@module/vite";
import { InteractionsController } from "@rest/oidc/controllers";
import {
  OidcAccountService,
  OidcAdapter,
  OidcResourceService,
} from "@rest/oidc/services";
import { readFileSync } from "fs";
import { dirname } from "path";
import { envs, isProduction } from "./envs";
import { oidcDb } from "./mikro-orm";

const pkg = JSON.parse(readFileSync("./package.json", { encoding: "utf8" }));

export const config: Partial<TsED.Configuration> = configure(
  {
    envs: envs,
    version: pkg.version,
    disableComponentsScan: true,
    exclude: ["**/*.spec.ts"],
  },
  useVite({
    root: dirname(require.resolve("@web/oidc")),
  }),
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
    initialAccessToken: envs.OIDC_INITIAL_ACCESS_TOKEN,
    extraClientMetadata: {
      properties: ["webhook_account", "group", "data", "identifier"],
    },
  }),
  useMikroOrm({
    default: oidcDb,
  }),
  useDomain({ domains: [requireDomain("@domain/oidc")] }),
);
