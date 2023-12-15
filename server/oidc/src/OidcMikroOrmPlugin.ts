import { Type } from "@tsed/core";
import { Constant, Inject, InjectorService, Module } from "@tsed/di";
import "@tsed/mikro-orm";
import { OidcSettings } from "@tsed/oidc-provider";
import { type OidcClientsMethods } from "./interfaces/OidcClientsMethods";
import { ModelEntity } from "./adapter";

declare global {
  namespace TsED {
    interface OIDCPluginSettings {
      mikroOrm?: {
        Clients?: Type<OidcClientsMethods>;
        entities: Record<string, ModelEntity>;
      };
    }
  }
}

@Module()
export class OidcMikroOrmPlugin {
  @Constant("oidc.plugins.mikroOrm.Clients", "default")
  protected Clients: Type<OidcClientsMethods>;

  @Constant("oidc.plugins.mikroOrm.entities.Client", "Client")
  protected clientEntity: string;

  @Inject()
  protected injector: InjectorService;

  async $alterOidcConfiguration(config: OidcSettings): Promise<OidcSettings> {
    const client = this.injector.get<OidcClientsMethods>(this.Clients);
    if (!client) {
      throw new Error(
        `OidcClientsMethods service "${this.clientEntity}" not found`,
      );
    }
    return {
      ...config,
      clients: await client.findClients(),
    };
  }
}
