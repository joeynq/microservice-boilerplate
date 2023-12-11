import "@tsed/ajv";
import { PlatformApplication } from "@tsed/common";
import { Configuration, Inject } from "@tsed/di";
import "@tsed/oidc-provider";
import "@tsed/platform-express"; // /!\ keep this import
import "@tsed/swagger";
import { config } from "./config/index";
import { InteractionsController } from "@auth/http";

@Configuration({
  ...config,
  acceptMimes: ["application/json"],
  httpsPort: false, // CHANGE
  disableComponentsScan: true,
  mount: {
    "/": [InteractionsController],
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
    "compression",
    "method-override",
    "json-parser",
    { use: "urlencoded-parser", options: { extended: true } },
  ],
  vite: {
    root: "../../../client/auth-web/src/pages",
  },
  exclude: ["**/*.spec.ts"],
})
export class Server {
  @Inject()
  protected app: PlatformApplication;

  @Configuration()
  protected settings: Configuration;
}
