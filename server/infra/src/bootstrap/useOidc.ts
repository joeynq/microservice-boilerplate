import { MikroOrmAdapter, OidcClientsMethods } from "@module/oidc";
import { AnyClass, arrayToRecord } from "@repo/utils/object";
import { Type } from "@tsed/core";
import { OidcAccountsMethods, OidcSettings } from "@tsed/oidc-provider";
import { PlatformViewsSettings } from "@tsed/platform-views";

export interface UseOidcConfig extends Omit<OidcSettings, "Accounts"> {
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
  const { interactionControllers, views, services, ...other } = options;
  console.log("options", options.entities);
  return {
    mount: {
      "/": [interactionControllers],
    },
    oidc: {
      path: "/oidc",
      Adapter: MikroOrmAdapter,
      plugins: {
        mikroOrm: {
          Clients: services.clients,
          entities: arrayToRecord(options.entities),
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
      scopes: ["address", "email", "phone", "profile", "offline_access"],
      allowHttpLocalhost: true,
      ...other,
    },
    views,
  };
};
