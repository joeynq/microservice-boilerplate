import { readFileSync } from "fs";
import { envs } from "./envs/index";
import loggerConfig from "./logger";
import oidcConfig from "./oidc";
import mikroOrm from "./mikro-orm";
import { FileSyncAdapter } from "@tsed/adapters";
import { MikroOrmModule } from "@module/tsed-mikro-orm";

const pkg = JSON.parse(readFileSync("./package.json", { encoding: "utf8" }));

export const config: Partial<TsED.Configuration> = {
  imports: [MikroOrmModule],
  version: pkg.version,
  envs,
  logger: loggerConfig,
  oidc: oidcConfig,
  adapters: [FileSyncAdapter],
  mikroOrm: mikroOrm,
};
