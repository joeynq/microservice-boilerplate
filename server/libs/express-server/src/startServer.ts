import { configure } from "@module/infra";
import { useExpressMiddlewares } from "@module/infra/bootstrap";
import { type AnyClass } from "@shared/utils/object";
import { $log } from "@tsed/common";
import { PlatformExpress } from "@tsed/platform-express";

export const startServer = async (
  server: AnyClass,
  config: Partial<TsED.Configuration> = {},
) => {
  try {
    const platform = await PlatformExpress.bootstrap(
      server,
      configure(config, useExpressMiddlewares()),
    );
    await platform.listen();

    process.on("SIGINT", () => {
      platform.stop();
    });
  } catch (error) {
    $log.error({
      event: "SERVER_BOOTSTRAP_ERROR",
      message: (error as Error).message,
      stack: (error as Error).stack,
    });
  }
};
