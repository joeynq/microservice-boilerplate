import { MikroOrmAdapter, OidcClientsMethods } from "@module/oidc";
import { Type } from "@tsed/core";
import { OidcAccountsMethods, OidcSettings } from "@tsed/oidc-provider";
import { PlatformViewsSettings } from "@tsed/platform-views";

export interface UseOidcConfig extends Omit<OidcSettings, "Accounts"> {
  interactionControllers: { new (): unknown };
  services: {
    accounts: Type<OidcAccountsMethods>;
    clients: Type<OidcClientsMethods>;
  };
  entities: Record<string, never>;
  views?: PlatformViewsSettings;
}

export const useOidc = (
  options: UseOidcConfig,
): Partial<TsED.Configuration> => {
  const { interactionControllers, views, services, ...other } = options;
  return {
    mount: {
      "/": [interactionControllers],
    },
    oidc: {
      Adapter: MikroOrmAdapter,
      plugins: {
        mikroOrm: {
          Clients: services.clients,
          entities: options.entities,
        },
      },
      Accounts: services.accounts,
      ...other,
    },
    views,
  };
};
