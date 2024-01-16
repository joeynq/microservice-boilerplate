export const LoginPayloadSchema = {
  email: {
    type: "string",
    format: "email",
    minLength: 1,
  },
  password: {
    type: "string",
    minLength: 1,
  },
  type: "object",
  additionalProperties: false,
} as const;
