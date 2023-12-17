import { MikroORM, defineConfig } from "@mikro-orm/core";
import { Migrator } from "@mikro-orm/migrations";
import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { requireDomain } from "@module/infra";
import { ensure, ensureTruthy } from "@repo/utils/ensure";
import { isNumberString } from "@repo/utils/number";
import { parse as urlParse } from "@repo/utils/url";
import { Command } from "commander";
import { config } from "dotenv";
import { resolve } from "node:path";
import { choose } from "promptly";
import { rimraf } from "rimraf";
import { requireArg } from "../../utils/requireArg";

interface MigrateOptions {
  env: string;
  help?: boolean;
  reset?: boolean;
  yes?: boolean;
}

export const migrate = async (domain: string, options: MigrateOptions) => {
  if (!domain) {
    console.error("Missing <domain> argument");
    process.exit(0);
  }

  requireArg(options, ["env"]);
  config({ path: resolve(process.cwd(), options.env) });

  ensure(process.env.DATABASE_URL, "Missing DATABASE_URL");

  const parsed = urlParse(process.env.DATABASE_URL);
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
  ensure(database, "Invalid DATABASE_URL");

  const [domainName, env = "local"] = domain.split(":");

  console.log(`Running migrations for domain ${domainName}...`);

  const migrationsDir = resolve(
    process.cwd(),
    `migrations/${domainName}/${env}`,
  );

  console.log(`Setting up connection to ${process.env.DATABASE_URL}...`);

  const { entities } = requireDomain(`@domain/${domainName}`);

  const dbConfig = defineConfig({
    dbName: database,
    host: hostname,
    user: username,
    password: password,
    port: parseInt(port),
    driver: PostgreSqlDriver,
    migrations: {
      snapshot: true,
      pathTs: migrationsDir,
    },
    extensions: [Migrator],
    entities,
  });

  const orm = await MikroORM.init(dbConfig);

  if (options.reset) {
    if (options.yes) {
      const confirm = await choose(
        "Reset flag is set, all data will be lost! Do you want to continue? (y/n)",
        ["y", "n"],
      );

      if (confirm.toLowerCase() !== "y") {
        console.log("Aborting...");
        await orm.close(true);
        process.exit(0);
      }
    }

    console.log(`Removing ${migrationsDir}...`);
    await rimraf(migrationsDir);

    console.log("Resetting database...");
    await orm.schema.refreshDatabase();
  }

  const migrator = orm.getMigrator();
  await migrator.createMigration();
  await migrator.up();

  await orm.close(true);
};

export const command = new Command()
  .description("run migrations")
  .argument("<domain>", "domain name.")
  .option("-e, --env <path>", "path to environment file")
  .option("-r, --reset", "reset migrations")
  .option("-y, --yes", "skip confirmation")
  .action(migrate);
