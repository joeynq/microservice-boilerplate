#! /usr/bin/env ts-node
import "reflect-metadata";
import { migrate } from "./commands/migrate";
import { program } from "./program";

program
  .command("migrate")
  .description("run migrations")
  .argument("<env>", "environment name.")
  .option("-c, --config <path>", "path to the config file")
  .option(
    "-d, --dir <path>",
    "migrations directory (default: ./migrations)",
    "./migrations",
  )
  .option("-r, --reset", "reset migrations")
  .option("-y, --yes", "skip confirmation")
  .action(migrate);

program.parse(process.argv);
