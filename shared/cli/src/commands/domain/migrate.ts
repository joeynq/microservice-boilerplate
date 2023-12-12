import { MikroORM } from "@mikro-orm/core";
import { Migrator } from "@mikro-orm/migrations";
import { Command } from "commander";
import { resolve } from "node:path";
import { choose } from "promptly";
import { rimraf } from "rimraf";

interface MigrateOptions {
  config?: string;
  help?: boolean;
  reset?: boolean;
  yes?: boolean;
}

export const migrate = async (domain: string, options: MigrateOptions) => {
  if (!domain) {
    console.error("Missing <domain> argument");
    process.exit(0);
  }

  const [domainName, env = "local"] = domain.split(":");

  const migrationsDir = resolve(
    process.cwd(),
    `migrations/${domainName}/${env}`,
  );
  const { config } = await import(`@domain/${domainName}`);

  console.log(`Running migrations for ${env} environment...`);

  config.migrations = {
    snapshot: true,
    pathTs: migrationsDir,
  };
  if (!config.extensions) {
    config.extensions = [];
  }
  config.extensions.push(Migrator);

  const orm = await MikroORM.init(config);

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
  .option(
    "-c, --config <path>",
    "path to config file. default to <domain_dir>/src/config.ts",
    "<domain_dir>/src/config.ts",
  )
  .option("-r, --reset", "reset migrations")
  .option("-y, --yes", "skip confirmation")
  .action(migrate);
