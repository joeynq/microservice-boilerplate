import { type JSONSchemaType } from "ajv";

export interface RegisterPayload {
  email: string;
  password: string;
  profile?: Record<string, unknown>;
}

export const registerSchema: JSONSchemaType<RegisterPayload> = {
  type: "object",
  required: ["email", "password"],
  properties: {
    email: {
      type: "string",
      title: "Email address",
      description: "Use as user identifier",
      format: "email",
    },
    password: {
      type: "string",
      title: "Password",
      description:
        "Password must contain at least 8 characters, 1 letter, 1 number and 1 special character",
      minLength: 8,
      pattern: "^(?=.*[A-Za-z])(?=.*\\d)(?=.*[@$!%*#?&])[A-Za-z\\d@$!%*#?&]+$",
    },
    profile: {
      nullable: true,
      type: "object",
      additionalProperties: true,
    },
  },
};
