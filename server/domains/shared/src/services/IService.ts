import { EntityManager, Loaded } from "@mikro-orm/core";
import { ISearchQuery } from "..";
import { BaseEntity } from "../entities/BaseEntity";
import {
  EventMap,
  IEventEmitter,
  ITypedEventEmitter,
} from "./TypedEventEmitter";

export interface IService<
  Entity extends BaseEntity,
  Events extends EventMap = EventMap,
> {
  events: ITypedEventEmitter<Events>;
  overrideEventEmitter(event: IEventEmitter): void;
  search(query?: ISearchQuery<Entity>): Promise<[Entity[], number]>;
  getById(id: string): Promise<Loaded<Entity> | null>;
  exists(id: string): Promise<boolean>;
  init(em: EntityManager): void;
  readonly initialized: boolean;
}
