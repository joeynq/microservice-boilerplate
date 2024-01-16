import { ensure } from "@shared/utils";
import { Barrelsby } from "barrelsby/bin";
import { Command } from "commander";
import path from "node:path";
import * as prettier from "prettier";
import { generateSchema, generateService } from "../../lib/codegen";

export interface CodeGenOptions {
  input: string;
  output: string;
}

const isUrl = (input: string) => {
  try {
    new URL(input);
    return true;
  } catch {
    return false;
  }
};

export const codegen = async (options: CodeGenOptions) => {
  ensure(options.input, "Missing <input> argument");
  ensure(options.output, "Missing <output> argument");

  const input = isUrl(options.input)
    ? options.input
    : path.resolve(process.cwd(), options.input);
  const output = path.resolve(process.cwd(), options.output);

  console.log(`Generating code from ${input}...`);

  if (!require("fs").existsSync(output)) {
    require("fs").mkdirSync(output, { recursive: true });
  }

  await generateService({ input, output });
  await generateSchema({ input, output });

  await Barrelsby({ directory: output + "/schemas", name: "index" });
  await Barrelsby({ directory: output, name: "index" });
};

export const command = new Command()
  .description("Generate code from OpenAPI schema")
  .option("-i, --input <input>", "Path to OpenAPI schema")
  .option("-o, --output <output>", "Output path")
  .action(codegen);
