import { WebhookService } from "@module/infra";
import { Injectable } from "@tsed/di";
import { ClientDTO, OidcWebhookEvent } from "../dto/models";

@Injectable()
export class AccountWebhookService extends WebhookService<OidcWebhookEvent> {
  constructor(client: ClientDTO) {
    super(client.account_webhook!, client.client_id, client.client_secret);
  }
}
