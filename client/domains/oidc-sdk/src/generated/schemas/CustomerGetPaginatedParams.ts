export const CustomerGetPaginatedParamsSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    properties: {
      page: {
        type: "integer",
        default: 0,
        minimum: 0,
        multipleOf: 1,
      },
      size: {
        type: "integer",
        default: 20,
        minimum: 1,
        multipleOf: 1,
      },
      sort: {
        type: "object",
        additionalProperties: {
          type: "string",
          enum: ["asc", "desc"],
        },
      },
      keyword: {
        type: "string",
      },
    },
    required: [],
  },
} as const;
