import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { ensure } from "@shared/utils/ensure";
import { Command } from "commander";
import { config as dotenv } from "dotenv";
import { resolve } from "node:path";
import { choose } from "promptly";
import { rimraf } from "rimraf";
import { configDb } from "../../utils/configDb";
import { guessDotEnv } from "../../utils/guessDotEnv";

interface MigrateOptions {
  env?: string;
  help?: boolean;
  reset?: boolean;
  yes?: boolean;
}

export const migrate = async (domain: string, options: MigrateOptions) => {
  ensure(domain, "Missing <domain> argument");

  dotenv({ path: resolve(process.cwd(), guessDotEnv(options.env)) });

  const migrationsDir = resolve(
    process.cwd(),
    `migrations/${domain}/${process.env.NODE_ENV || "local"}`,
  );

  const orm = await configDb(domain, {
    driver: PostgreSqlDriver,
    migrations: {
      snapshot: true,
      path: migrationsDir,
      emit: "js",
    },
  });

  console.log(`Removing ${migrationsDir}...`);
  await rimraf(migrationsDir);

  if (options.reset) {
    if (!options.yes) {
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

    console.log("Resetting database...");
    await orm.schema.dropSchema();
    await orm.schema.createSchema();
  }

  const migrator = orm.getMigrator();
  const migration = await migrator.createMigration();
  console.log(`Created migration: ${migrationsDir}/${migration.fileName}`);
  await migrator.up();
  console.log("Migrations are done");

  await orm.close(true);
};

export const command = new Command()
  .description("run migrations")
  .argument("<domain>", "domain name.")
  .option("-e, --env <path>", "path to environment file")
  .option("-r, --reset", "reset migrations")
  .option("-y, --yes", "skip confirmation")
  .action(migrate);
