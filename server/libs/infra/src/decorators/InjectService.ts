import { IService } from "@domain/shared";
import { descriptorOf } from "@tsed/core";
import { Inject } from "@tsed/di";
import { Em } from "@tsed/mikro-orm";

export function InjectService(
  token: symbol,
  contextName = "default",
  eventName = "$afterRoutesInit"
): PropertyDecorator {
  return (target: any, propertyKey: string | symbol) => {
    let tokenString = token.toString().replace("Symbol(", "").replace(")", "")

    Inject(tokenString)(target, propertyKey);
    Em(contextName)(target, "$em");

    const descriptor = descriptorOf(target, eventName);

    Reflect.defineProperty(target, eventName, {
      value() {
        const service = this[propertyKey] as IService<any>;
        console.log('serrvice111111111111111111', service, propertyKey)
        console.log("token", tokenString)
        if (!service.initialized) {
          service.init(this["$em"]);
        }

        return descriptor && descriptor.value && descriptor.value.call(this);
      },
    });
  };
}
