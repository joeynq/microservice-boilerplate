import path from "node:path";

interface GenerateOptions {
  input: string;
  output: string;
}

export const generateService = async (options: GenerateOptions) => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { generateApi } = require("swagger-typescript-api");
  await generateApi({
    ...options,
    templates: path.join(__dirname, "../../template/sta-jsonschema"),
    httpClientType: "axios",
    generateClient: false,
    generateResponses: true,
    generateRouteTypes: true,
    generateUnionEnums: true,
    cleanOutput: true,
    unwrapResponseData: true,
    modular: true,
    moduleNameIndex: 0,
    extractRequestBody: true,
    extractRequestParams: true,
    primitiveTypeConstructs: (constructs: any) => ({
      ...constructs,
      string: {
        "date-time": "Date",
      },
    }),
    onParseSchema: (originalSchema, parsedSchema) => {
      console.log(
        "originalSchema",
        originalSchema,
        "parsedSchema",
        parsedSchema,
      );
    },
  });
};
