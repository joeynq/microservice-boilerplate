import {
  BeforeRoutesInit,
  Inject,
  Injectable,
  InjectorService,
  PlatformHandler,
} from "@tsed/common";

export const WebhookEventSymbol = Symbol("WebhookEvent");

export interface WebhookEventFilter<T> {
  [methodName: string]: (event: T) => boolean;
}

@Injectable()
export abstract class BaseWebhook implements BeforeRoutesInit {
  @Inject() protected injector: InjectorService;

  $beforeRoutesInit(): void {
    const platformHandler =
      this.injector.get<PlatformHandler>(PlatformHandler)!;
    const provider = this.injector.getProvider(this.constructor)!;
    if (this.injector.get(provider.token)?.$execute) {
      provider.store.set(
        "$execute",
        platformHandler.createCustomHandler(provider, "$execute"),
      );
    }
  }
}
