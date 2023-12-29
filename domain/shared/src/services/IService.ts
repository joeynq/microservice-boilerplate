import { EntityManager, Loaded } from "@mikro-orm/core";
import { BaseEntity } from "../entities/BaseEntity";

export interface IService<Entity extends BaseEntity> {
  getById(id: string): Promise<Loaded<Entity> | null>;
  exists(id: string): Promise<boolean>;
  init(em: EntityManager): void;
  readonly initialized: boolean;
}
