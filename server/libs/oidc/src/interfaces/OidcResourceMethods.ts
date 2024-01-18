import { KeyObject } from "crypto";

export interface ResourceServer {
  scope: string;
  audience?: string;
  accessTokenTTL?: number;
  accessTokenFormat?: "opaque" | "jwt";
  jwt?: {
    sign?:
      | {
          alg?:
            | "PS256"
            | "PS384"
            | "PS512"
            | "ES256"
            | "ES256K"
            | "ES384"
            | "ES512"
            | "EdDSA"
            | "RS256"
            | "RS384"
            | "RS512";
          kid?: string;
        }
      | {
          alg: "HS256" | "HS384" | "HS512";
          key: KeyObject | Buffer;
          kid?: string;
        };
    encrypt?: {
      alg:
        | "dir"
        | "RSA-OAEP"
        | "RSA-OAEP-256"
        | "RSA-OAEP-384"
        | "RSA-OAEP-512"
        | "ECDH-ES"
        | "ECDH-ES+A128KW"
        | "ECDH-ES+A192KW"
        | "ECDH-ES+A256KW"
        | "A128KW"
        | "A192KW"
        | "A256KW"
        | "A128GCMKW"
        | "A192GCMKW"
        | "A256GCMKW";
      enc:
        | "A128CBC-HS256"
        | "A128GCM"
        | "A192CBC-HS384"
        | "A192GCM"
        | "A256CBC-HS512"
        | "A256GCM";
      key: KeyObject | Buffer;
      kid?: string;
    };
  };
}

export interface OidcResourceMethods {
  defaultResource?: () => Promise<string | string[]>;
  getResourceServerInfo(
    resourceIndicator: string,
    clientId: string,
  ): Promise<ResourceServer>;
}

export const OidcResourceMethods: unique symbol = Symbol("OidcResourceMethods");
