import { ViteService } from "@module/vite-remix";
import { PlatformContext } from "@tsed/common";
import {
  Constant,
  Inject,
  InjectContext,
  InjectorService,
  Module,
} from "@tsed/di";
import { INTERACTIONS, OidcSettings } from "@tsed/oidc-provider";
import { OidcResourceMethods } from "./interfaces";
import { ensure } from "@shared/utils";
import { Type } from "@tsed/core";

declare global {
  namespace TsED {
    interface OIDCPluginSettings {
      extends: {
        url?: (provider: any, ctx: any, interaction: any) => string;
        mikroOrmContext?: string;
        resourceService?: Type<OidcResourceMethods>;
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

  @Constant("oidc.plugins.extends.resourceService")
  protected resourceService?: Type<OidcResourceMethods>;

  @Inject()
  protected viteService: ViteService;

  @InjectContext()
  $ctx: PlatformContext;

  async $alterOidcConfiguration(config: OidcSettings): Promise<OidcSettings> {
    const provider = this.injector
      .getProviders()
      .find((provider) => provider.subType === INTERACTIONS);

    if (!provider) {
      return config;
    }

    config.renderError = async (ctx, out, error) => {
      const html = await this.viteService.render("oidc-error.vite", {
        $ctx: this.$ctx,
        error,
      });
      ctx.body = html;
    };

    if (this.url) {
      config.interactions = {
        ...(config.interactions || {}),
        url: (ctx, interaction) => {
          return this.url!(provider, ctx, interaction);
        },
      };
    }

    if (config.features?.resourceIndicators?.enabled) {
      const resourceService =
        this.injector.get<OidcResourceMethods>(OidcResourceMethods);
      ensure(resourceService, "Resource service is not defined");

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
