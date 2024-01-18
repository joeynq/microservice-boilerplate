import {
  IDatabaseDriver,
  MikroORM,
  Options,
  defineConfig,
} from "@mikro-orm/core";
import { ensure, ensureTruthy } from "@shared/utils/ensure";
import { isNumberString } from "@shared/utils/number";
import { parse } from "@shared/utils/url";
import { requireDomain } from "../lib/requireDomain";
import { cwd } from "process";

export const configDb = async (
  domain: string,
  options: Partial<Options<IDatabaseDriver>> = {},
) => {
  ensure(process.env.DATABASE_URL, "Missing DATABASE_URL");

  const parsed = parse(process.env.DATABASE_URL);
  ensure(parsed, "Invalid DATABASE_URL");

  const {
    protocol = "postgresql:",
    username = "postgres",
    password = "postgres",
    hostname = "localhost",
    port = "5432",
    path: database,
  } = parsed;
  ensureTruthy(protocol === "postgresql:", "Invalid DATABASE_URL");
  ensureTruthy(isNumberString(port), "Invalid DATABASE_URL");
  ensureTruthy(database !== "/" || database, "Invalid DATABASE_URL");

  console.log(`Setting up connection to ${process.env.DATABASE_URL}...`);

  const config = defineConfig({
    dbName: database!.slice(1),
    host: hostname,
    user: username,
    password: password,
    port: parseInt(port),
    entities: requireDomain(`${cwd()}/node_modules/@domain/${domain}`).entities,
    ...options,
  });

  return MikroORM.init(config);
};
