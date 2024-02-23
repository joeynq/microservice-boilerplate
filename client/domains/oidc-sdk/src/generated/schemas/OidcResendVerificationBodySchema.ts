export const OidcResendVerificationBodySchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    email: {
      type: "string",
    },
  },
} as const;
