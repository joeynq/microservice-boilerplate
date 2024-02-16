import EventEmitter from "events";

export type EventMap<T = any> = Record<string, T>;

export type EventListener<TPayload = any> = (arg: TPayload) => void;

export interface ITypedEventEmitter<TEvents extends EventMap = EventMap> {
  emit<TEventName extends keyof TEvents & string>(
    eventName: TEventName | `${TEventName}.error`,
    eventArg: TEvents[TEventName],
  ): void;

  once<TEventName extends keyof TEvents & string>(
    eventName: TEventName | `${TEventName}.error`,
    handler: EventListener<TEvents[TEventName]>,
  ): void;
  on<TEventName extends keyof TEvents & string>(
    eventName: TEventName | `${TEventName}.error`,
    handler: EventListener<TEvents[TEventName]>,
  ): void;
  off<TEventName extends keyof TEvents & string>(
    eventName: TEventName | `${TEventName}.error`,
    handler: EventListener<TEvents[TEventName]>,
  ): void;
}

export interface IEventEmitter {
  emit(eventName: string, eventArg: any): void;
  once(eventName: string, handler: EventListener): void;
  on(eventName: string, handler: EventListener): void;
  off(eventName: string, handler: EventListener): void;
}

export class TypedEventEmitter<TEvents extends EventMap = EventMap>
  implements ITypedEventEmitter<TEvents>
{
  constructor(private baseEmitter: IEventEmitter = new EventEmitter()) {}

  emit<TEventName extends keyof TEvents & string>(
    eventName: TEventName,
    eventArg?: TEvents[TEventName],
  ) {
    this.baseEmitter.emit(eventName, eventArg);
  }

  once<TEventName extends keyof TEvents & string>(
    eventName: TEventName,
    handler: EventListener<TEvents[TEventName]>,
  ) {
    this.baseEmitter.once(eventName, handler);
  }

  on<TEventName extends keyof TEvents & string>(
    eventName: TEventName,
    handler: EventListener<TEvents[TEventName]>,
  ) {
    this.baseEmitter.on(eventName, handler as any);
  }

  off<TEventName extends keyof TEvents & string>(
    eventName: TEventName,
    handler: EventListener<TEvents[TEventName]>,
  ) {
    this.baseEmitter.off(eventName, handler as any);
  }
}
