import { Connection, IDatabaseDriver, Options } from "@mikro-orm/core";
import { Configuration } from "@tsed/di";
import { MikroOrmModule } from "@tsed/mikro-orm";

export interface MikroOrmConfiguration {
  default: Options<IDatabaseDriver<Connection>>;
  [contextName: string]: Options<IDatabaseDriver<Connection>>;
}

export const useMikroOrm = (
  config: MikroOrmConfiguration,
): Partial<Configuration> => {
  return {
    imports: [MikroOrmModule],
    mikroOrm: Object.entries(config).map(([contextName, options]) => {
      return {
        ...options,
        contextName,
      };
    }),
  };
};
