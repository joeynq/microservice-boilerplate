import { BaseService, Emit } from "@domain/shared";
import {
  type Dictionary,
  EntityManager,
  EntityRepository,
  UniqueConstraintViolationException,
  ref,
  wrap,
} from "@mikro-orm/core";
import { ensure } from "@shared/utils";
import { Account, Customer, ProfileProperty } from "../entities";
import { InvalidCustomerException } from "../exceptions";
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
    customerId: string,
    profile?: Dictionary<any>,
  ) {
    const entity = this.createEntity({
      primaryEmail: email,
      password: hashedPassword,
      customer: customerId,
    });

    const customer = await this.em.findOne(
      Customer,
      { _id: customerId },
      { populate: ["settings"] },
    );
    ensure(customer, new InvalidCustomerException(customerId));

    const profileSettings = customer.settings
      .getItems()
      .find((setting) => setting.name === "profile");

    if (profileSettings) {
      const $id = profileSettings?.schema.$id;

      const jsonRef = (path: string) => `${$id}/${path.replace(".", "/")}`;

      Object.entries(profile ?? {}).forEach(([key, value]) => {
        entity.profile.add(
          wrap(new ProfileProperty()).assign(
            {
              account: entity,
              customerSetting: ref(profileSettings),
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
