import { BaseService, Emit } from "@domain/shared";
import {
  type Dictionary,
  EntityManager,
  EntityRepository,
  UniqueConstraintViolationException,
  ref,
  wrap,
} from "@mikro-orm/core";
import { Account, ProfileProperty, Setting } from "../entities";
import { EmailExistsException } from "../exceptions/EmailExistsException";
import { IAccountService } from "../interfaces/IAccountService";
import { AccountEvents } from "../events";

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

  @Emit<AccountEvents>(AccountEvents.AccountCreated)
  async register(
    email: string,
    hashedPassword: string,
    profile?: Dictionary<any>,
  ) {
    const entity = this.createEntity({
      primaryEmail: email,
      password: hashedPassword,
    });

    const setting = await this.em.findOne(Setting, {
      name: "profile",
    });

    if (setting) {
      const $id = setting?.schema.$id;

      const jsonRef = (path: string) => `${$id}/${path.replace(".", "/")}`;

      Object.entries(profile ?? {}).forEach(([key, value]) => {
        entity.profile.add(
          wrap(new ProfileProperty()).assign(
            {
              account: entity,
              setting: ref(setting),
              ref: jsonRef(key),
              name: key,
              value,
            },
            { em: this.em },
          ),
        );
      });
    }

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
