import { OidcClientsMethods } from "@module/oidc";
import { AnyClass, arrayToRecord } from "@repo/utils/object";
import { OIDCRedisAdapter, RedisAdapter } from "@tsed/adapters-redis";
import { Type } from "@tsed/core";
import { OidcAccountsMethods, OidcSettings } from "@tsed/oidc-provider";
import { PlatformViewsSettings } from "@tsed/platform-views";

export interface UseOidcConfig extends Omit<OidcSettings, "Accounts"> {
  connectionName?: string;
  interactionControllers: { new (): unknown };
  services: {
    accounts: Type<OidcAccountsMethods>;
    clients: Type<OidcClientsMethods>;
  };
  entities: AnyClass[];
  views?: PlatformViewsSettings;
}

export const useOidc = (
  options: UseOidcConfig,
): Partial<TsED.Configuration> => {
  const {
    interactionControllers,
    views,
    services,
    connectionName = "default",
    ...other
  } = options;
  const entities = arrayToRecord(options.entities);
  entities.clients = entities.Client!;
  return {
    mount: {
      "/": [interactionControllers],
    },
    adapters: {
      Adapter: RedisAdapter,
      connectionName,
    },
    oidc: {
      path: "/oidc",
      Adapter: OIDCRedisAdapter,
      connectionName,
      plugins: {
        mikroOrm: {
          Clients: services.clients,
          entities,
        },
      },
      Accounts: services.accounts,
      conformIdTokenClaims: false,
      pkce: {
        methods: ["S256"],
        required: (ctx) => {
          return !ctx.oidc.params?.id_token_hint;
        },
      },
      features: {
        devInteractions: { enabled: false },
      },
      rotateRefreshToken: false,
      issueRefreshToken() {
        return true;
      },
      scopes: [
        "address",
        "email",
        "phone",
        "profile",
        "offline_access",
        "openid",
      ],
      allowHttpLocalhost: true,
      ...other,
    },
    views,
  };
};
