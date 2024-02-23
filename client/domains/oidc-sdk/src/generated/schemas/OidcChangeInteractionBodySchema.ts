export const OidcChangeInteractionBodySchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    prompt: {
      type: "string",
      enum: [
        "login",
        "consent",
        "select_account",
        "create",
        "email_verification",
        "none",
      ],
    },
  },
} as const;
