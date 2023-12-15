import {
  EntityClass,
  EntityManager,
  Loaded,
  MikroORM,
  Options,
  FilterQuery,
  wrap,
} from "@mikro-orm/core";
import { convertToCamelCase, convertToSnakeCase, ensure } from "@repo/utils";
import {
  Adapter,
  AdapterConstructorOptions,
  AdapterModel,
} from "@tsed/adapters";
import { Hooks } from "@tsed/core";
import {
  Configuration,
  Constant,
  Injectable,
  OnInit,
  Opts,
  ProviderScope,
  Scope,
} from "@tsed/di";
import { OidcAdapterMethods } from "@tsed/oidc-provider";
import { ModelEntity } from "./types";
import { Em } from "@tsed/mikro-orm";

export interface MikroOrmAdapterOptions<
  Entity extends EntityClass<ModelEntity> = EntityClass<ModelEntity>,
> extends AdapterConstructorOptions {
  contextName?: string;
  modelMap: Map<string, Entity>;
}

@Injectable()
@Scope(ProviderScope.INSTANCE)
export class MikroOrmAdapter<Model extends AdapterModel>
  extends Adapter<Model>
  implements OidcAdapterMethods, OnInit
{
  readonly hooks = new Hooks();
  readonly contextName: string;
  readonly context: Options;

  @Constant("oidc.plugins.mikroOrm.entities")
  readonly modelMap: Record<string, EntityClass<ModelEntity>>;

  @Em()
  protected em!: EntityManager;

  get entity() {
    const entity = this.modelMap[this.collectionName];
    if (!entity) {
      throw new Error(
        `Entity class for collection "${this.collectionName}" is not defined`,
      );
    }

    return entity;
  }

  get db() {
    const entity = this.entity;
    return this.em.getRepository(entity);
  }

  constructor(
    @Opts options: MikroOrmAdapterOptions,
    @Configuration() protected configuration: Configuration,
  ) {
    super(options, configuration);
  }

  async $onInit() {
    const orm = await MikroORM.init(this.context);
    this.em = orm.em.fork();
  }

  protected async save<T = never>(...entities: T[]) {
    await this.em.persistAndFlush(entities);
  }

  protected async remove<T = never>(...entities: T[]) {
    await this.em.removeAndFlush(entities);
  }

  protected returnEntity(entity: Loaded<ModelEntity>): Model;
  protected returnEntity(entity: Loaded<ModelEntity>[]): Model[];
  protected returnEntity(
    entity: Loaded<ModelEntity> | Loaded<ModelEntity>[],
  ): Model | Model[] {
    if (Array.isArray(entity)) {
      return entity.map((e) => this.returnEntity(e));
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return convertToSnakeCase((entity as any).toJSON() as any) as Model;
  }

  async create(value: Partial<Model>, expiresAt?: Date): Promise<Model> {
    delete value._id;
    const data = this.em.create(this.entity, {
      ...convertToCamelCase(value),
      expiresAt,
    });

    await this.save(data);
    return this.returnEntity(data);
  }

  async update(
    id: string,
    value: Model,
    expiresAt?: Date,
  ): Promise<Model | undefined> {
    return this.updateOne({ _id: id }, value, expiresAt);
  }

  async updateOne(
    predicate: Partial<Model> | { _id: string },
    value: Partial<Model>,
    expiresAt?: Date,
  ): Promise<Model | undefined> {
    const db = await this.db;
    const entity = await db.findOne(
      convertToCamelCase(predicate) as FilterQuery<ModelEntity>,
    );
    ensure(entity, `Entity with id "${predicate}" not found`);
    wrap(entity).assign({ ...convertToCamelCase(value), expiresAt });

    await this.save(entity);
    return this.returnEntity(entity);
  }

  async upsert(id: string, value: Model, expiresAt?: Date): Promise<Model> {
    const entity = await this.db.upsert({
      ...value,
      _id: id,
      expiresAt: expiresAt,
    });
    return this.returnEntity(entity);
  }

  async findOne(
    predicate: Partial<Model> | { _id: string },
  ): Promise<Model | undefined> {
    const entity = await this.db.findOne(predicate);
    if (!entity) {
      return;
    }
    return this.returnEntity(entity);
  }

  async findById(id: string): Promise<Model | undefined> {
    return this.findOne({ _id: id });
  }

  async findAll(predicate: Partial<Model> = {}): Promise<Model[]> {
    const entities = await this.db.find(predicate);
    return this.returnEntity(entities);
  }

  async deleteOne(
    predicate: Partial<Model> | { _id: string },
  ): Promise<Model | undefined> {
    const entity = await this.findOne(predicate);
    if (!entity) {
      return;
    }
    this.remove(entity);
    return entity;
  }

  async deleteMany(predicate: Partial<Model>): Promise<Model[]> {
    const entities = await this.findAll(predicate);
    this.remove(...entities);
    return entities;
  }

  deleteById(id: string): Promise<Model | undefined> {
    return this.deleteOne({ _id: id });
  }
}
