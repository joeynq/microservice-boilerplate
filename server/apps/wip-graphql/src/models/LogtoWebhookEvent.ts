import { DateTime, Enum, Optional, Required } from "@tsed/schema";
import { LogtoUserEntity } from "./LogtoUserEntity";
import { LogtoApplicationEntity } from "./LogtoApplicationEntity";
import { LogtoEventType } from "../consts/LogtoEventType";

export class LogtoWebhookEvent {
  @Required()
  hookId: string;

  @Required()
  @Enum(LogtoEventType)
  event: LogtoEventType;

  @Required()
  @DateTime()
  createdAt: Date;

  @Optional()
  sessionId?: string;

  @Optional()
  userAgent?: string;

  @Optional()
  userId?: string;

  @Optional()
  userIp?: string;

  @Optional()
  user?: LogtoUserEntity;

  @Optional()
  application: LogtoApplicationEntity;
}
