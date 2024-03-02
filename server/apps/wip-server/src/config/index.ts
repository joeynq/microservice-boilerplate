import * as webhooks from "@graphql/wip/webhooks";
import { configure, requireDomain } from "@module/infra";
import {
  useControllers,
  useDomain,
  useMikroOrm,
  useRedis,
} from "@module/infra/bootstrap";
import { readFileSync } from "fs";
import { envs } from "./envs";
import { wipDb } from "./mikro-orm";
import { typegraphql } from "./typegraphql";
import { useGraphql } from "@module/graphql";

const pkg = JSON.parse(readFileSync("./package.json", { encoding: "utf8" }));

export const config: Partial<TsED.Configuration> = configure(
  {
    envs: envs,
    port: process.env.PORT ?? 8080,
    version: pkg.version,
    disableComponentsScan: true,
    exclude: ["**/*.spec.ts"],
  },
  useControllers("webhooks", webhooks),
  useGraphql("graphql", typegraphql),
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
  useMikroOrm({
    default: wipDb,
  }),
  useDomain({ domains: [requireDomain("@domain/wip")] }),
);
