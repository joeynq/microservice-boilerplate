import {
  MikroORM,
  wrap,
  type EntityClass,
  type EntityManager,
  type FilterQuery,
  type Loaded,
  type Options,
} from "@mikro-orm/core";
import { convertToCamelCase, convertToSnakeCase } from "@repo/utils/casing";
import { ensure } from "@repo/utils/ensure";
import {
  Adapter,
  type AdapterConstructorOptions,
  type AdapterModel,
} from "@tsed/adapters";
import { Hooks } from "@tsed/core";
import {
  Configuration,
  Constant,
  Injectable,
  Opts,
  ProviderScope,
  Scope,
  type OnInit,
} from "@tsed/di";
import { Em } from "@tsed/mikro-orm";
import { type OidcAdapterMethods } from "@tsed/oidc-provider";
import { type ModelEntity } from "./types";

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
  implements OidcAdapterMethods
{
  readonly hooks = new Hooks();
  readonly contextName: string;
  readonly context: Options;

  @Constant("oidc.plugins.mikroOrm.entities")
  readonly modelMap: Record<string, EntityClass<ModelEntity>>;

  protected em!: EntityManager;

  get entity() {
    if (this.collectionName === "clients") {
      return this.modelMap["Client"]!;
    }
    const entity = this.modelMap[this.collectionName];
    ensure(
      entity,
      `Entity class for collection "${this.collectionName}" not found`,
    );

    return entity;
  }

  async db() {
    const entity = this.entity;
    if (!this.em) {
      const orm = await MikroORM.init(this.context);
      this.em = orm.em.fork();
    }
    return this.em.getRepository(entity);
  }

  constructor(
    @Opts options: MikroOrmAdapterOptions,
    @Configuration() protected configuration: Configuration,
  ) {
    super(options, configuration);
    this.contextName = options.contextName || "default";
    this.context = configuration.mikroOrm?.find(
      (ctx) => ctx.contextName === this.contextName,
    ) as Options;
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

    const entityData = (entity as any).toJSON();
    if (this.collectionName === "clients" || this.collectionName === "Client") {
      entityData.clientId = entityData._id;
    }

    return convertToSnakeCase(entityData) as Model;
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
    const db = await this.db();
    const entity = await db.findOne(
      convertToCamelCase(predicate) as FilterQuery<ModelEntity>,
    );
    ensure(entity, `Entity with id "${predicate}" not found`);
    wrap(entity).assign({ ...convertToCamelCase(value), expiresAt });

    await this.save(entity);
    return this.returnEntity(entity);
  }

  async upsert(id: string, value: Model, expiresAt?: Date): Promise<Model> {
    const db = await this.db();
    const entity = await db.upsert({
      ...value,
      _id: id,
      expiresAt: expiresAt,
    });
    return this.returnEntity(entity);
  }

  async findOne(
    predicate: Partial<Model> | { _id: string },
  ): Promise<Model | undefined> {
    const db = await this.db();
    const entity = await db.findOne(predicate);
    if (!entity) {
      return;
    }
    return this.returnEntity(entity);
  }

  async findById(id: string): Promise<Model | undefined> {
    return this.findOne({ _id: id });
  }

  async findAll(predicate: Partial<Model> = {}): Promise<Model[]> {
    const db = await this.db();
    const entities = await db.find(predicate);
    console.log(JSON.stringify(entities, null, 2));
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
