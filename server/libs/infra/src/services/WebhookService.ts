import { ITypedEventEmitter, TypedEventEmitter } from "@domain/shared";
import { $log } from "@tsed/common";
import { WebhookException } from "../exceptions";
import { BaseWebhookEvent, WebhookResponse } from "../models";

export abstract class WebhookService<TEvent extends BaseWebhookEvent> {
  protected emitter: ITypedEventEmitter = new TypedEventEmitter();

  get basicToken() {
    return Buffer.from(`${this.clientId}:${this.clientSecret}`).toString(
      "base64",
    );
  }

  constructor(
    protected url: string,
    private clientId: string,
    private clientSecret: string,
  ) {}

  static eventName<TEvent extends BaseWebhookEvent>(
    event: TEvent,
    failed?: boolean,
  ) {
    return `webhook:${event.action}${failed ? ".error" : ""}`;
  }

  private emit(event: TEvent, result: WebhookResponse | WebhookException) {
    this.emitter.emit(
      WebhookService.eventName(event, result instanceof WebhookException),
      {
        event,
        result,
      },
    );
  }

  onSuccess(event: TEvent, listener: (response: WebhookResponse) => void) {
    this.emitter.on(WebhookService.eventName(event), listener);
  }

  onFailed(event: TEvent, listener: (error: WebhookException) => void) {
    this.emitter.on(WebhookService.eventName(event, true), listener);
  }

  async notify(event: TEvent) {
    try {
      $log.info(`Notifying webhook: ${this.url}`);
      const result = await fetch(this.url, {
        body: JSON.stringify(event),
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${this.basicToken}`,
        },
        method: "POST",
      }).then((res) => res.json() as Promise<WebhookResponse>);

      if (result.status === "error") {
        throw new WebhookException(event, result.message!);
      }

      $log.info(`Webhook notified: ${this.url}`);

      this.emit(event, result);
    } catch (error) {
      $log.error(error);
      const exception =
        error instanceof WebhookException
          ? error
          : new WebhookException(event, (error as Error).message);
      this.emit(event, exception);
    }
  }
}
