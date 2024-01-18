import { OIDCRedisAdapter, RedisAdapter } from "@tsed/adapters-redis";
import { OidcSettings } from "@tsed/oidc-provider";
import { PlatformViewsSettings } from "@tsed/platform-views";
import "./OidcExtendsPlugin";
import { OidcResourceMethods } from "./interfaces";
import { Type } from "@tsed/core";

export interface UseOidcConfig extends Omit<OidcSettings, "Accounts"> {
  connectionName?: string;
  controller: { new (): unknown };
  views?: PlatformViewsSettings;
  resourceService?: Type<OidcResourceMethods>;
}

export const useOidc = (
  options: UseOidcConfig,
): Partial<TsED.Configuration> => {
  const {
    controller,
    views,
    connectionName = "default",
    Adapter = OIDCRedisAdapter,
    ...other
  } = options;
  return {
    mount: {
      "/": [controller],
    },
    adapters: {
      Adapter: RedisAdapter,
      connectionName,
    },
    oidc: {
      clients: [],
      path: "/oidc",
      Adapter,
      connectionName,
      plugins: {
        extends: {
          url: (provider, _, interaction) => {
            return provider.path
              .replace(/:uid/, interaction.uid)
              .replace(/:name/, interaction.prompt.name);
          },
          resourceService: options.resourceService,
        },
      },
      conformIdTokenClaims: false,
      pkce: {
        methods: ["S256"],
        required: (ctx) => {
          return !ctx.oidc.params?.id_token_hint;
        },
      },
      features: {
        devInteractions: { enabled: false },
        resourceIndicators: {
          enabled: !!options.resourceService,
        },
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
