import { ensure } from "@repo/utils/ensure";
import { Command } from "commander";
import { config as dotenv } from "dotenv";
import { resolve } from "node:path";
import { configDb } from "../../utils/configDb";
import { PostgreSqlDriver } from "@mikro-orm/postgresql";

interface SeedOptions {
  env: string;
  help?: boolean;
  reset?: boolean;
  yes?: boolean;
}

export const seed = async (domain: string, options: SeedOptions) => {
  ensure(domain, "Missing <domain> argument");
  ensure(options.env, "Missing --env option");
  dotenv({ path: resolve(process.cwd(), options.env) });

  const orm = await configDb(domain, {
    driver: PostgreSqlDriver,
    seeder: { path: "./seeders", emit: "ts" },
  });

  const seeder = orm.getSeeder();
  await seeder.seed();

  await orm.close(true);
};

export const command = new Command()
  .description("Seed database.")
  .argument("<domain>", "domain name.")
  .option("-e, --env <path>", "path to environment file")
  .option("-r, --reset", "reset migrations")
  .option("-y, --yes", "skip confirmation")
  .action(seed);
