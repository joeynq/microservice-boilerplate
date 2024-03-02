import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  overwrite: true,
  schema: "http://localhost:8080/graphql",
  documents: ["documents/**/*.graphql"],
  generates: {
    "src/generated/api.ts": {
      plugins: [
        "typescript",
        "typescript-operations",
        "typescript-graphql-request",
      ],
      config: {
        maybeValue: "T",
        scalars: {
          DateTimeISO: "string",
        },
        strictScalars: true,
        schema: "zod",
        skipTypename: true,
        gqlImport: "graphql-tag#gql",
      },
    },
  },
};

export default config;
