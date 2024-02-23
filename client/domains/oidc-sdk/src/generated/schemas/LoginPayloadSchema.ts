export const LoginPayloadSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    email: {
      type: "string",
      format: "email",
      minLength: 1,
    },
    password: {
      type: "string",
      minLength: 1,
    },
    remember: {
      type: "boolean",
    },
  },
} as const;
