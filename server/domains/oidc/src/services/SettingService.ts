import { BaseService } from "@domain/shared";
import { Setting } from "../entities";
import { ISettingService } from "../interfaces";
import { EntityManager, EntityRepository } from "@mikro-orm/core";

export class SettingService
  extends BaseService<Setting>
  implements ISettingService
{
  entityName = Setting;
  private repository: EntityRepository<Setting>;

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  async getAll() {
    return this.repository.findAll();
  }

  async getByName(name: string) {
    return this.repository.findOne({ name });
  }
}
