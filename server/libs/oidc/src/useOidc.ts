import { OIDCRedisAdapter, RedisAdapter } from "@tsed/adapters-redis";
import { Type } from "@tsed/core";
import { OidcAccountsMethods, OidcSettings } from "@tsed/oidc-provider";
import { PlatformViewsSettings } from "@tsed/platform-views";
import "./OidcExtendsPlugin";
import { OidcResourceMethods } from "./interfaces";

export interface UseOidcConfig extends Omit<OidcSettings, "Accounts"> {
  connectionName?: string;
  controller: { new (): unknown };
  views?: PlatformViewsSettings;
  resourceService?: Type<OidcResourceMethods>;
  accountService: Type<OidcAccountsMethods>;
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
          resourceService: options.resourceService,
          accountService: options.accountService,
        },
      },
      extraParams: ["view"],
      conformIdTokenClaims: false,
      pkce: {
        methods: ["S256"],
        required: (ctx, client) => {
          return (
            client.clientAuthMethod !== "client_secret_basic" &&
            !ctx.oidc.params?.login_hint
          );
        },
      },
      features: {
        devInteractions: { enabled: false },
        resourceIndicators: {
          enabled: !!options.resourceService,
          useGrantedResource: () => {
            // @param ctx - koa request context
            // @param model - depending on the request's grant_type this can be either an AuthorizationCode, BackchannelAuthenticationRequest,
            //                RefreshToken, or DeviceCode model instance.
            return true;
          },
        },
        registration: {
          enabled: true,
        },
        registrationManagement: {
          enabled: true,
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
      claims: {
        address: ["address"],
        email: ["email", "email_verified"],
        phone: ["phone_number", "phone_number_verified"],
        profile: [
          "birthdate",
          "family_name",
          "gender",
          "given_name",
          "locale",
          "middle_name",
          "name",
          "nickname",
          "picture",
          "preferred_username",
          "profile",
          "updated_at",
          "website",
          "zoneinfo",
        ],
      },
      allowHttpLocalhost: true,
      renderError(ctx, out) {
        ctx.body = out;
      },
      ...other,
    },
    views,
  };
};
