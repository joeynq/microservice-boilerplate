export const RegisterPayloadSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    email: {
      type: "string",
      format: "email",
    },
    password: {
      type: "string",
      minLength: 1,
    },
    profile: {
      type: "object",
      additionalProperties: true,
    },
  },
} as const;
