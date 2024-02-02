import { BaseService } from "@domain/shared";
import {
  Dictionary,
  EntityManager,
  EntityRepository,
  UniqueConstraintViolationException,
  ref,
  wrap,
} from "@mikro-orm/core";
import { Account, Customer, ProfileProperty } from "../entities";
import { EmailExistsException } from "../exceptions/EmailExistsException";
import { IAccountService } from "../interfaces/IAccountService";
import { ensure } from "@shared/utils";
import { InvalidCustomerException } from "../exceptions";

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

    // await wrap(entity).populate(["customer", "customer.settings"]);
    const customer = await this.em.findOne(Customer, { _id: customerId }, { populate: ["settings"] })
    ensure(customer, new InvalidCustomerException(customerId))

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
