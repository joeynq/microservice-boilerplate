import { MikroORM, Options } from "@mikro-orm/core";
import { resolve } from "node:path";
import { choose } from "promptly";
import { rimraf } from "rimraf";
import { requireArg } from "../utils/requireArg";

interface MigrateOptions {
  config: string;
  dir: string;
  help?: boolean;
  reset?: boolean;
  yes?: boolean;
}

export const migrate = async (env: string, options: MigrateOptions) => {
  requireArg(options, ["config", "dir"]);

  const configPath = resolve(process.cwd(), options.config);
  const migrationsDir = `${options.dir}/${env}`;

  console.log(`Running migrations for ${env} environment...`);

  const config = (await import(configPath)).default as Options;
  config.migrations = {
    snapshot: true,
    pathTs: migrationsDir,
  };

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
