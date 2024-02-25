import { AdditionalProperties, Any, Optional, Required } from "@tsed/schema";

export class LogtoIdentityEntity {
  @Required()
  userId: string;

  @AdditionalProperties(Any)
  @Optional()
  details: Record<string, any>;
}
