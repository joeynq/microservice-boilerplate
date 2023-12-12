import { AccountService } from "@auth/http";
import { OIDCRedisAdapter } from "@tsed/adapters-redis";
import { OidcSettings } from "@tsed/oidc-provider";

const settings: OidcSettings = {
  path: "/oidc",
  Adapter: OIDCRedisAdapter,
  connectionName: "default",
  Accounts: AccountService,
  cookies: {
    keys: ["Oidc"],
  },
  jwksPath: "./jwks.jon",
  clients: [],
  claims: {
    openid: ["sub"],
    email: ["email", "email_verified"],
  },
  features: {
    // disable the packaged interactions
    devInteractions: { enabled: false },
    encryption: { enabled: true },
    introspection: { enabled: true },
    revocation: { enabled: true },
  },
};

export default settings;
