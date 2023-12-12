import { controllers } from "@auth/http";
import { RedisAdapter } from "@tsed/adapters-redis";
import "@tsed/ajv";
import { PlatformApplication } from "@tsed/common";
import { Configuration, Inject } from "@tsed/di";
import "@tsed/oidc-provider";
import "@tsed/platform-express"; // /!\ keep this import
import "@tsed/swagger";
import { config } from "./config/index";


@Configuration({
  ...config,
  acceptMimes: ["application/json"],
  httpsPort: false, // CHANGE
  disableComponentsScan: true,
  adapters: {
    Adapter: RedisAdapter,
    connectionName: "default",
  },
  mount: {
    "/": [...Object.values(controllers)],
  },
  swagger: [
    {
      path: "/doc",
      specVersion: "3.0.1",
    },
  ],
  middlewares: [
    "cors",
    "cookie-parser",
    "method-override",
    "json-parser",
    { use: "urlencoded-parser", options: { extended: true } },
  ],
  vite: {
    root: require.resolve("@auth/web"),
  },
  exclude: ["**/*.spec.ts"],
})
export class Server {
  @Inject()
  protected app!: PlatformApplication;

  @Configuration()
  protected settings!: Configuration;
}
