import { ensure } from "@shared/utils";
import { PlatformContext } from "@tsed/common";
import { Type } from "@tsed/core";
import {
  Constant,
  Inject,
  InjectContext,
  InjectorService,
  Module,
} from "@tsed/di";
import {
  INTERACTIONS,
  OidcAccountsMethods,
  OidcSettings,
} from "@tsed/oidc-provider";
import { OidcAccountsService, OidcResourceMethods } from "./interfaces";

declare global {
  namespace TsED {
    interface OIDCPluginSettings {
      extends: {
        url?: (provider: any, ctx: any, interaction: any) => string;
        mikroOrmContext?: string;
        resourceService?: Type<OidcResourceMethods>;
        accountService: Type<OidcAccountsMethods>;
        initialAccessToken?: string;
      };
    }
  }
}

@Module()
export class OidcExtendsPlugin {
  @Inject()
  protected injector: InjectorService;

  @Constant("oidc.plugins.extends.url")
  protected url?: (provider: any, ctx: any, interaction: any) => string;

  @Constant("oidc.plugins.extends.initialAccessToken")
  protected initialAccessToken?: string;

  @InjectContext()
  $ctx: PlatformContext;

  async $alterOidcConfiguration(config: OidcSettings): Promise<OidcSettings> {
    const provider = this.injector
      .getProviders()
      .find((provider) => provider.subType === INTERACTIONS);

    if (!provider) {
      return config;
    }

    const accountService =
      this.injector.get<OidcAccountsMethods>(OidcAccountsService);
    ensure(accountService, "Account service is not defined");

    config.findAccount = (_, sub) => {
      return accountService.findAccount(sub, undefined);
    };

    if (this.url) {
      config.interactions = {
        ...(config.interactions || {}),
        url: (ctx, interaction) => {
          return this.url!(provider, ctx, interaction);
        },
      };
    }

    config.features!.registration!.enabled = !!this.initialAccessToken;
    if (this.initialAccessToken) {
      config.features!.registration!.initialAccessToken =
        this.initialAccessToken;
    }

    console.log("config", config.features);

    if (config.features?.resourceIndicators?.enabled) {
      const resourceService =
        this.injector.get<OidcResourceMethods>(OidcResourceMethods);
      ensure(resourceService, "Resource service is not defined");

      config.formats = {
        customizers: {
          async jwt(ctx, token, parts) {
            const account = await accountService.findAccount(
              String(parts.payload.sub),
              undefined,
            );

            if (account) {
              parts.payload = {
                ...parts.payload,
                ...account,
              };
            }
            return parts;
          },
        },
      };

      if (typeof resourceService!.defaultResource === "function") {
        config.features.resourceIndicators.defaultResource = async () => {
          return resourceService!.defaultResource!();
        };
      }
      config.features.resourceIndicators.getResourceServerInfo = async (
        _,
        resourceIndicator,
        client,
      ) => {
        return resourceService.getResourceServerInfo(
          resourceIndicator,
          client.clientId,
        );
      };
    }

    return config;
  }
}
