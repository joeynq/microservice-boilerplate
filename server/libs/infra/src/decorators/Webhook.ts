import { Controller } from "@tsed/common";

const WebhookEventSymbol = Symbol("WebhookEvent");

export function Webhook(name: string) {
  return (target: any) => {
    Controller(`/${name}`)(target);
    return target;
  };
}

export function WebhookEvent<T>(filter: (event: T) => boolean) {
  return (target: any, key: string) => {
    const filters = Reflect.getMetadata(WebhookEventSymbol, target) || {};
    filters[key] = filter;
    Reflect.defineMetadata(WebhookEventSymbol, filters, target);
  };
}
