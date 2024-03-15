import { defineConfig } from "@mikro-orm/core";
import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { requireDomain } from "@module/infra";
import { ensure } from "@shared/utils";
import { parse } from "@shared/utils/url";

const domainWip = requireDomain("@domain/wip");

ensure(process.env.DATABASE_URL, "DATABASE_URL is not defined");

const parsed = parse(process.env.DATABASE_URL);
ensure(parsed, "DATABASE_URL is not valid");

export default defineConfig({
  entities: domainWip.entities,
  clientUrl: process.env.DATABASE_URL,
  driver: PostgreSqlDriver,
  debug: true,
});
