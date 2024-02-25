import {
  $log,
  Controller,
  EndpointMetadata,
  PlatformContext,
  Post,
} from "@tsed/common";
import { descriptorOf, useDecorators } from "@tsed/core";
import { Exception } from "@tsed/exceptions";
import { WebhookEventFilter, WebhookEventSymbol } from "../controllers";

export function Webhook(name: string) {
  return useDecorators(Controller(`/${name}`), (target: any) => {
    const filters: WebhookEventFilter<any> = Reflect.getMetadata(
      WebhookEventSymbol,
      target.prototype,
    );
    const endpoint = EndpointMetadata.get(target.prototype, "$execute");

    Object.defineProperty(target.prototype, "$execute", {
      value: async function (ctx: PlatformContext) {
        ctx.endpoint = endpoint;
        const event = ctx.request.body;
        const methodName = Object.keys(filters).find((key) =>
          filters[key]?.(event),
        );

        const theMethod = methodName ? target.prototype[methodName] : undefined;
        if (theMethod) {
          $log.info(
            `Executing ${methodName} for event ${JSON.stringify(event)}`,
          );
          try {
            await theMethod.call(this, event);
            ctx.response.status(200).body({
              status: "success",
              message: `Event ${methodName} successfully processed.`,
            });
          } catch (error) {
            $log.error(
              `Error processing event ${methodName} with method ${JSON.stringify(
                event,
                null,
                2,
              )}`,
              error,
            );
            const status = error instanceof Exception ? error.status : 500;
            ctx.response.status(status).body({
              status: "error",
              message: `Error processing event ${JSON.stringify(
                event,
              )} with method ${methodName}`,
            });
          }
        }
      },
    });

    Post("/")(
      target.prototype,
      "$execute",
      descriptorOf(target.prototype, "$execute"),
    );
    // const platformHandler = PlatformHandler.from(target);

    // const filters: WebhookEventFilter<any> = Reflect.getMetadata(
    //   WebhookEventSymbol,
    //   target.prototype,
    // );

    const tableData = Object.keys(filters).map((key) => ({
      Webhook: target.name,
      Path: `/webhooks/${name}`,
      Method: key,
      Event: String(filters[key]),
    }));
    $log.printTable(tableData);

    return target;
  });
}

export function WebhookEvent<T>(filter: (event: T) => boolean) {
  return (target: any, key: string) => {
    const filters = Reflect.getMetadata(WebhookEventSymbol, target) || {};
    filters[key] = filter;
    Reflect.defineMetadata(WebhookEventSymbol, filters, target);
  };
}
