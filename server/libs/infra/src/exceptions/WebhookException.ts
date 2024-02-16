import { BaseWebhookEvent } from "../models";

export class WebhookException extends Error {
  constructor(
    private event: BaseWebhookEvent,
    message: string,
  ) {
    super(message);
    this.name = "WebhookException";
  }
}
