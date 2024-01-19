export const CreateCustomerPayloadSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    name: {
      type: "string",
    },
  },
} as const;
