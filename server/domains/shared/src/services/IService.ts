import { EntityManager, Loaded } from "@mikro-orm/core";
import { ISearchQuery } from "..";
import { BaseEntity } from "../entities/BaseEntity";

export interface IService<Entity extends BaseEntity> {
  search(query?: ISearchQuery<Entity>): Promise<[Entity[], number]>;
  getById(id: string): Promise<Loaded<Entity> | null>;
  exists(id: string): Promise<boolean>;
  init(em: EntityManager): void;
  readonly initialized: boolean;
}
