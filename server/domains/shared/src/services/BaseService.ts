import {
  EntityClass,
  EntityData,
  EntityManager,
  EntityName,
  QueryOrderMap,
  RequiredEntityData,
  wrap,
} from "@mikro-orm/core";
import { BaseEntity } from "../entities/BaseEntity";
import { IService } from "./IService";
import { ISearchQuery } from "..";
import {
  EventMap,
  IEventEmitter,
  TypedEventEmitter,
} from "./TypedEventEmitter";

export abstract class BaseService<
  Entity extends BaseEntity,
  Events extends EventMap = EventMap,
> implements IService<Entity, Events>
{
  protected abstract entityName: EntityName<Entity>;
  protected em: EntityManager;
  protected defaultLimit?: number = 40;
  protected defaultSort?: QueryOrderMap<Entity>;

  public events: TypedEventEmitter<Events> = new TypedEventEmitter();

  constructor() {}

  get initialized() {
    return !!this.em;
  }

  overrideEventEmitter(event: IEventEmitter) {
    this.events = new TypedEventEmitter(event);
  }

  init(em: EntityManager) {
    this.em = em;
  }

  async getById(id: string) {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return this.em.findOne(this.entityName, { _id: id });
  }

  async search(query?: ISearchQuery<Entity>): Promise<[Entity[], number]> {
    return this.em.findAndCount(this.entityName, query?.filter || {}, {
      limit: query?.paging?.limit || this.defaultLimit,
      offset: query?.paging?.cursor || 0,
      orderBy: query?.sort || this.defaultSort,
    });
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
