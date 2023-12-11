import * as tsImport from "ts-import";
import { Command } from "commander";
import { version } from "../../package.json";
import { walk } from "../utils/walk";
import { resolve } from "node:path";

export const program = new Command();

const commandsRoot = resolve(__dirname, "../commands");

const files = walk(commandsRoot);

files.map((file) => {
  const { command } = tsImport.loadSync(file);
  const cmd = command as Command;
  const name = file
    .replace(commandsRoot, "")
    .replace(".ts", "")
    .split("/")
    .filter(Boolean)
    .join(":");

  cmd.name(name);
  console.log(`Loaded command ${cmd.name()}`);
  program.addCommand(cmd);
});

program.version(version, "-v, --version", "output the current version");
program.showHelpAfterError();
