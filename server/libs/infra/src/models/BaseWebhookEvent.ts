import { DateTime, Name, Property } from "@tsed/schema";

export abstract class BaseWebhookEvent<
  EventName extends string = string,
  Payload = any,
> {
  @Property()
  @Name("event_id")
  eventId: string;

  @Property()
  action: EventName;

  @Property()
  actor: string;

  @Property()
  payload?: Payload;

  @Property()
  @DateTime()
  @Name("published_at")
  publishedAt: Date;

  @Property()
  version: string;

  @Property()
  @Name("request_id")
  requestId: string;
}
