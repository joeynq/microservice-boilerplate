import { Constant, Inject, InjectorService, Module } from "@tsed/di";
import { INTERACTIONS, OidcSettings } from "@tsed/oidc-provider";

declare global {
  namespace TsED {
    interface OIDCPluginSettings {
      extends: {
        url: (provider: any, ctx: any, interaction: any) => string;
        mikroOrmContext?: string;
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

  async $alterOidcConfiguration(config: OidcSettings): Promise<OidcSettings> {
    const provider = this.injector
      .getProviders()
      .find((provider) => provider.subType === INTERACTIONS);

    if (!provider) {
      return config;
    }

    if (this.url) {
      config.interactions = {
        ...(config.interactions || {}),
        url: (ctx, interaction) => {
          return this.url!(provider, ctx, interaction);
        },
      };
    }

    return config;
  }
}
