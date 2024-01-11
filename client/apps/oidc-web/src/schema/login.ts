import { JSONSchemaType } from "ajv";

export interface LoginPayload {
  email: string;
  password: string;
}

export const loginSchema: JSONSchemaType<LoginPayload> = {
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
  },
  required: ["email", "password"],
};
