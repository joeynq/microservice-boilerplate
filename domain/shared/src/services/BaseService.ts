import {
  EntityClass,
  EntityData,
  EntityManager,
  EntityName,
  RequiredEntityData,
  wrap,
} from "@mikro-orm/core";
import { BaseEntity } from "../entities/BaseEntity";
import { IService } from "./IService";

export abstract class BaseService<Entity extends BaseEntity>
  implements IService<Entity>
{
  abstract entityName: EntityName<Entity>;
  protected em: EntityManager;
  constructor() {}

  get initialized() {
    return !!this.em;
  }

  init(em: EntityManager) {
    this.em = em;
  }

  async getById(id: string) {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return this.em.findOne(this.entityName, { _id: id });
  }

  async exists(id: string): Promise<boolean> {
    return !!(await this.getById(id));
  }

  protected async updateEntity(data: EntityData<EntityClass<Entity>>) {
    return wrap(data).assign(data);
  }

  protected async saveEntities(...entities: Entity[]) {
    return this.em.persistAndFlush(entities);
  }

  protected createEntity(data: RequiredEntityData<Entity>) {
    return this.em.create(this.entityName, data);
  }
}
