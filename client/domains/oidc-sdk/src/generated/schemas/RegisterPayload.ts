export const RegisterPayloadSchema = {
  email: {
    type: "string",
    format: "email",
  },
  password: {
    type: "string",
    minLength: 1,
  },
  type: "object",
  additionalProperties: false,
} as const;
