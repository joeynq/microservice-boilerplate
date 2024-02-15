import { AccountEvents } from "@domain/oidc/events";
import { BaseWebhookEvent } from "@module/infra";
import { Property } from "@tsed/schema";

export class OidcWebhookEvent<Payload = any> extends BaseWebhookEvent<
  AccountEvents,
  Payload
> {
  @Property()
  client_id: string;

  @Property()
  customer_id: string;

  @Property()
  account_impact: string;
}
