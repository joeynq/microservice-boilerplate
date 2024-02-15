import { ITypedEventEmitter } from "../services";

export interface EmitOptions {
  emitterProp: string;
}

export function Emit<T extends string = string>(
  eventName: T,
  { emitterProp }: EmitOptions = { emitterProp: "events" },
) {
  return function (
    _target: any,
    _propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    // run the function
    const original = descriptor.value;
    descriptor.value = async function (...args: any[]) {
      const emitter = this[emitterProp] as ITypedEventEmitter;
      try {
        const result = await original.apply(this, args);
        emitter?.emit(eventName, result);
        return result;
      } catch (error) {
        emitter?.emit(`${eventName}.error`, error);
        throw error;
      }
    };

    return descriptor;
  };
}
