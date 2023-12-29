import { ensure } from "@shared/utils/ensure";
import { Command } from "commander";
import { config as dotenv } from "dotenv";
import { resolve } from "node:path";
import { configDb } from "../../utils/configDb";
import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { guessDotEnv } from "../../utils/guessDotEnv";

interface SeedOptions {
  env?: string;
  help?: boolean;
  reset?: boolean;
  yes?: boolean;
}

export const seed = async (
  domain: string,
  name: string,
  options: SeedOptions,
) => {
  ensure(domain, "Missing <domain> argument");
  ensure(name, "Missing <name> argument");
  dotenv({ path: resolve(process.cwd(), guessDotEnv(options.env)) });

  const seedDir = resolve(
    process.cwd(),
    `seeders/${domain}/${process.env.NODE_ENV || "local"}`,
  );

  if (!existsSync(seedDir)) {
    console.log(`Creating ${seedDir}...`);
    mkdirSync(seedDir, { recursive: true });
  }

  const className = `${name[0]!.toUpperCase()}${name.slice(1)}Seeder`;
  const seederFile = resolve(seedDir, `${className}.ts`);

  if (!existsSync(seederFile)) {
    console.log(`Seeder ${className} does not exist, creating...`);
    const template = readFileSync(
      resolve(__dirname, "../../template/Seeder.ts.tpl"),
      "utf-8",
    );
    const content = template.replace(/__NAME__/g, className);

    // save file
    console.log(`Saving ${seederFile}...`);
    writeFileSync(seederFile, content, "utf-8");
  } else {
    const orm = await configDb(domain, {
      driver: PostgreSqlDriver,
      seeder: { path: seedDir, emit: "ts" },
    });
    console.log(`Connecting to ${domain}...`);
    const seederClass = require(resolve(seedDir, `${className}.ts`))[className];
    console.log(`Seeding ${domain}...`);

    const seeder = orm.getSeeder();
    await seeder.seed(seederClass);

    await orm.close(true);
  }
};

export const command = new Command()
  .description("Seed database.")
  .argument("<domain>", "domain name.")
  .argument("<name>", "seed name.")
  .option("-e, --env <path>", "path to environment file")
  .option("-r, --reset", "reset migrations")
  .option("-y, --yes", "skip confirmation")
  .action(seed);
