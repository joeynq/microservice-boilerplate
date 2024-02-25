import { Enum, Optional, Required } from "@tsed/schema";

export class LogtoApplicationEntity {
  @Required()
  id: string;

  @Required()
  @Enum("SPA")
  type: "SPA";

  @Required()
  name: string;

  @Optional()
  description: string;
}
