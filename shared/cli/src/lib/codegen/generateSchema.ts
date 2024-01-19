import { dereference } from "@apidevtools/json-schema-ref-parser";
import { openapiSchemaToJsonSchema as toJsonSchema } from "@openapi-contrib/openapi-schema-to-json-schema";
import { OpenAPI3 } from "@openapi-contrib/openapi-schema-to-json-schema/dist/openapi-schema-types";
import { camelToPascalCase, ensure, getVal } from "@shared/utils";
import chalk from "chalk";
import { readFileSync, writeFileSync } from "node:fs";
import { convertParametersToJSONSchema } from "openapi-jsonschema-parameters";

interface GenerateOptions {
  input: string;
  output: string;
}

export const generateSchema = async (options: GenerateOptions) => {
  const content = readFileSync(options.input, "utf-8");
  const json = JSON.parse(content);
  const otherJson = Object.freeze(JSON.parse(content));

  const schema = (await dereference(
    Object.assign({}, json),
  )) as unknown as OpenAPI3;

  ensure(schema.paths, "Invalid OpenAPI schema");

  const schemaPath = `${options.output}/schemas`;

  if (!require("fs").existsSync(schemaPath)) {
    require("fs").mkdirSync(schemaPath, { recursive: true });
  }

  // loop through all paths and convert parameters to JSON schema
  for (const [path, methods] of Object.entries(schema.paths)) {
    for (const [method, operation] of Object.entries(methods)) {
      if (operation.requestBody) {
        const paramName = getVal(
          otherJson,
          `paths.${path}.${method}.requestBody.content.application/json.schema.$ref`,
          camelToPascalCase(`${operation.operationId}Body`),
        )
          .split("/")
          .pop() as string;

        const opSchema = toJsonSchema(
          operation.requestBody.content["application/json"].schema,
        );
        const typeName = camelToPascalCase(paramName);
        const schemaName = camelToPascalCase(`${paramName}Schema`);

        if (!opSchema.properties || !Object.keys(opSchema.properties).length) {
          console.log(
            `Skipping empty schema for`,
            chalk.green(`${typeName}.ts`),
          );
          continue;
        }

        console.log(`Generating schema for`, chalk.green(`${typeName}.ts`));
        writeFileSync(
          `${schemaPath}/${schemaName}.ts`,
          `export const ${schemaName} = ${JSON.stringify(
            {
              type: "object",
              additionalProperties:
                opSchema.properties?.additionalProperties || false,
              properties: opSchema.properties,
            },
            null,
            2,
          )} as const;`,
          { encoding: "utf-8", flag: "w+" },
        );
      }
      if (operation.parameters) {
        const paramName = `${operation.operationId}Params`;
        const opSchema = convertParametersToJSONSchema(operation.parameters);
        const typeName = camelToPascalCase(paramName);
        const schemaName = camelToPascalCase(`${paramName}Schema`);

        if (!opSchema.query || !Object.keys(opSchema.query).length) {
          console.log(
            `Skipping empty schema for`,
            chalk.green(`${typeName}.ts`),
          );
          continue;
        }

        console.log(`Generating schema for`, chalk.green(`${typeName}.ts`));
        writeFileSync(
          `${schemaPath}/${typeName}.ts`,
          `export const ${schemaName} = ${JSON.stringify(
            {
              type: "object",
              additionalProperties:
                opSchema.query?.additionalProperties || false,
              properties: opSchema.query,
            },
            null,
            2,
          )} as const;`,
          { encoding: "utf-8", flag: "w+" },
        );
      }
    }
  }
};
