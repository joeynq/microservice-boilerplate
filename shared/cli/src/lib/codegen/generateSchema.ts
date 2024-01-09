import { writeFileSync } from "node:fs";
import { Config, createGenerator } from "ts-json-schema-generator";
interface GenerateOptions {
  input: string;
  output: string;
}

export const generateSchema = async (options: GenerateOptions) => {
  const config: Config = {
    path: options.input,
    tsconfig: "tsconfig.json",
    type: "*",
    expose: "all",
  };

  const schema = createGenerator(config).createSchema(config.type);

  const content = `export const schema = ${JSON.stringify(
    schema,
    null,
    2,
  )} as const;`;

  writeFileSync(options.output, content);
};
