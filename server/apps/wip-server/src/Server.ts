import "@module/infra";
import "@tsed/ajv";
import { PlatformApplication } from "@tsed/common";
import { Configuration, Inject } from "@tsed/di";
import "@tsed/oidc-provider";
import "@tsed/platform-express"; // /!\ keep this import
import "@tsed/swagger";
import { config } from "./config";

@Configuration(config)
export class Server {
  @Inject()
  protected app: PlatformApplication;

  @Configuration()
  protected settings: Configuration;
}
