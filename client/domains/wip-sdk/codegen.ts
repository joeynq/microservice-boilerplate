import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  overwrite: true,
  schema: "http://localhost:8080/graphql",
  documents: ["src/documents/**/*.graphql"],
  generates: {
    "src/generated/api.ts": {
      plugins: [
        "typescript",
        "typescript-operations",
        "typescript-validation-schema",
        "typescript-graphql-request",
      ],
      config: {
        scalars: {
          DateTimeISO: "string",
        },
        strictScalars: true,
        schema: "zod",
      },
    },
  },
};

export default config;
