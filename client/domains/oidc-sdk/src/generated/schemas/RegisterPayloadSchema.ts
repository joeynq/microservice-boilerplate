export const RegisterPayloadSchema = {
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
  type: "object",
  additionalProperties: false,
} as const;
