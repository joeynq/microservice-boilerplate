import { $log } from "@tsed/common";
import { Post } from "@tsed/schema";
import { WebhookResponse } from "../models";

export const WebhookEventSymbol = Symbol("WebhookEvent");

export interface WebhookEventFilter<T> {
  [methodName: string]: (event: T) => boolean;
}

export abstract class BaseWebhook {
  @Post("/")
  async $execute(event: any[]) {
    const filters: WebhookEventFilter<any> = Reflect.getMetadata(
      WebhookEventSymbol,
      this,
    );
    const methodName = Object.keys(filters).find((key) =>
      filters[key]?.(event),
    );

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const theMethod = methodName ? this[methodName] : undefined;

    if (theMethod) {
      $log.info(`Executing ${methodName} for event ${JSON.stringify(event)}`);
      try {
        await theMethod(event);
        return new WebhookResponse({
          status: "success",
          message: `Event ${JSON.stringify(event)} successfully processed.`,
        });
      } catch (error) {
        $log.error(
          `Error processing event ${JSON.stringify(event)} with method ${methodName}`,
          error,
        );
        return new WebhookResponse({
          status: "error",
          message: `Error processing event ${JSON.stringify(
            event,
          )} with method ${methodName}`,
        });
      }
    }
  }
}
