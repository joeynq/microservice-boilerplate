import { defineConfig } from "@mikro-orm/core";
import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { requireDomain } from "@module/infra";

const domainAuth = requireDomain("@domain/auth");

export default defineConfig({
  entities: domainAuth.entities,
  dbName: "auth",
  host: "localhost",
  user: "postgres",
  password: "postgres",
  driver: PostgreSqlDriver,
});
