import { BaseService } from "@domain/shared";
import {
  EntityManager,
  EntityRepository,
  RequiredEntityData,
  UniqueConstraintViolationException,
} from "@mikro-orm/core";
import { Account, Profile } from "../entities";
import { EmailExistsException } from "../exceptions/EmailExistsException";
import { IAccountService } from "../interfaces/IAccountService";

export class AccountService
  extends BaseService<Account>
  implements IAccountService
{
  entityName = Account;
  private repository: EntityRepository<Account>;

  constructor() {
    super();
  }

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  async register(
    email: string,
    hashedPassword: string,
    customerId: string,
    profile: RequiredEntityData<Profile> = {},
  ) {
    const entity = this.createEntity({
      primaryEmail: email,
      password: hashedPassword,
      customer: customerId,
      profile,
    });

    try {
      await this.saveEntities(entity);
    } catch (error) {
      if (error instanceof UniqueConstraintViolationException) {
        throw new EmailExistsException(email);
      }
      throw error;
    }

    return entity;
  }

  getByEmail(email: string) {
    return this.repository.findOne({ primaryEmail: email });
  }
}
