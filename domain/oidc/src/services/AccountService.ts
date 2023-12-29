import { BaseService } from "@domain/shared";
import {
  Dictionary,
  EntityManager,
  EntityRepository,
  UniqueConstraintViolationException,
} from "@mikro-orm/core";
import { Account } from "../entities";
import { EmailExistsException } from "../exceptions/EmailExistsException";
import { IAccountService } from "../interfaces/IAccountService";

export class AccountService
  extends BaseService<Account>
  implements IAccountService
{
  entityName = Account;
  private repository: EntityRepository<Account>;

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  async register(
    email: string,
    hashedPassword: string,
    customerId: string,
    profile?: Dictionary<any>,
  ) {
    const entity = this.createEntity({
      primaryEmail: email,
      password: hashedPassword,
      customer: customerId,
    });

    // await wrap(entity).populate(["customer", "customer.profileTemplate"]);

    // entity.customer.profileTemplate.getItems().forEach((template) => {
    //   if (hasOwn(profile, template.name)) {
    //     const profileProperty = this.em.create(ProfileProperty, {
    //       account: entity,
    //       template,
    //       value: profile[template.name],
    //     });
    //     entity.profile.add(profileProperty);
    //   } else {
    //     throw new InvalidProfileProperty(email, template.name);
    //   }
    // });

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
