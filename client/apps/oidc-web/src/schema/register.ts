import { JSONSchemaType } from "ajv";

export interface RegisterPayload {
  email: string;
  password: string;
  profile?: Record<string, unknown>;
}

export const registerSchema: JSONSchemaType<RegisterPayload> = {
  type: "object",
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
      description: "User password",
    },
    profile: {
      type: "object",
      title: "Profile",
      description: "User profile",
      additionalProperties: true,
      nullable: true,
    },
  },
  required: ["email", "password"],
};
