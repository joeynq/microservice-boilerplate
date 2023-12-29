import { IService } from "@domain/shared";
import { descriptorOf } from "@tsed/core";
import { Inject } from "@tsed/di";
import { Em } from "@tsed/mikro-orm";

export function InjectService(
  token: string,
  contextName = "default",
): PropertyDecorator {
  const eventName = "$afterRoutesInit";

  return (target: any, propertyKey: string | symbol) => {
    Inject(token)(target, propertyKey);
    Em(contextName)(target, "$em");

    const descriptor = descriptorOf(target, eventName);

    Reflect.defineProperty(target, eventName, {
      value() {
        const service = this[propertyKey] as IService<any>;
        if (!service.initialized) {
          service.init(this["$em"]);
        }

        return descriptor && descriptor.value && descriptor.value.call(this);
      },
    });
  };
}
