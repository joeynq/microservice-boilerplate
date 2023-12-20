import { Logger } from "@tsed/common";
import { Env } from "@tsed/core";
import { Configuration, registerProvider } from "@tsed/di";
import sirv from "sirv";
import { createServer, LogLevel, ViteDevServer } from "vite";
import { ViteConfig } from "../interfaces/ViteConfig";

export const VITE_SERVER = Symbol.for("VITE_DEV_SERVER");
export type VITE_SERVER = ViteDevServer;

registerProvider({
  provide: VITE_SERVER,
  deps: [Configuration, Logger],
  useAsyncFactory(settings: Configuration, logger: Logger) {
    const { statics: staticsOpts = {}, ...config } = settings.get<ViteConfig>(
      "vite",
      {},
    );
    const level = settings.logger.level;

    if (settings.env !== Env.PROD) {
      logger.info("Start Vite Dev Server 🚀...");

      return createServer({
        ...config,
        server: {
          ...(config?.server || {}),
          middlewareMode: true,
        },
        appType: "custom",
        logLevel: String(config.logLevel || level) as LogLevel,
      });
    }

    logger.info("Initialize statics vite application");

    return Promise.resolve({
      middlewares: sirv(`${config.root || ""}/dist/client`, {
        dotfiles: false,
        ...staticsOpts,
        dev: false,
      }),
    });
  },
  hooks: {
    $onDestroy(viteDevServer: Partial<ViteDevServer>): Promise<unknown> | void {
      return viteDevServer.close && viteDevServer.close();
    },
  },
});
