import { AnyClass } from "@repo/utils";
import { ensure } from "@repo/utils/ensure";
import { Type } from "@tsed/core";
import { Constant, Inject, InjectorService, Module } from "@tsed/di";
import "@tsed/mikro-orm";
import { OidcSettings } from "@tsed/oidc-provider";
import { type OidcClientsMethods } from "./interfaces/OidcClientsMethods";

declare global {
  namespace TsED {
    interface OIDCPluginSettings {
      mikroOrm?: {
        Clients?: Type<OidcClientsMethods>;
        entities: Record<string, AnyClass>;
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
    ensure(
      client,
      `OidcClientsMethods service "${this.clientEntity}" not found`,
    );
    const clients = await client.findClients();
    return {
      ...config,
      clients,
    };
  }
}
