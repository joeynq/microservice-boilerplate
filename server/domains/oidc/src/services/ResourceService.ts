import { BaseService } from "@domain/shared";
import { EntityManager, EntityRepository, Loaded } from "@mikro-orm/core";
import { nanoid } from "@shared/utils";
import { ResourceCreatePayload } from "../dto";
import { Resource } from "../entities";
import { IResourceService } from "../interfaces";

export class ResourceService
  extends BaseService<Resource>
  implements IResourceService
{
  entityName = Resource;
  private repository: EntityRepository<Resource>;

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  async getById(id: string): Promise<Loaded<Resource, never> | null> {
    return this.repository.findOne({ identifier: id });
  }

  async create(payload: ResourceCreatePayload): Promise<Resource> {
    const resource = this.repository.create({
      identifier: payload.identifier,
      displayName: payload.displayName ?? payload.name,
      name: payload.name,
      scopes: payload.scopes,
      description: payload.description,
      secret: nanoid(),
    });

    await this.saveEntities(resource);

    return resource;
  }
}
