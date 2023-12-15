import { Connection, IDatabaseDriver, Options } from "@mikro-orm/core";
import { Configuration } from "@tsed/di";
import { MikroOrmModule } from "@tsed/mikro-orm";

type MikroOrmInstance =
  | (Omit<Options<IDatabaseDriver<Connection>>, "entities"> & {
      domain: ReturnType<NodeRequire>;
    })
  | Options<IDatabaseDriver<Connection>>;

export interface MikroOrmConfiguration {
  default: MikroOrmInstance;
  [contextName: string]: MikroOrmInstance;
}

const isDomainConfig = (
  config: MikroOrmInstance,
): config is MikroOrmInstance & { domain: ReturnType<NodeRequire> } => {
  return "domain" in config;
};

export const useMikroOrm = (
  config: MikroOrmConfiguration,
): Partial<Configuration> => {
  return {
    imports: [MikroOrmModule],
    mikroOrm: Object.entries(config).map(([contextName, options]) => {
      if (!isDomainConfig(options)) {
        return {
          ...options,
          contextName,
        };
      }
      const { domain, ...other } = options;
      return {
        ...other,
        entities: Object.values(domain.entities),
        contextName,
      };
    }),
  };
};
