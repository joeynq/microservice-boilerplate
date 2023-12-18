import { Account, Client, Customer } from "@domain/auth/entities";
import { EntityManager } from "@mikro-orm/core";
import { Seeder } from "@mikro-orm/seeder";
import { GrantType, ResponseType, Scope } from "@domain/auth/value-objects";
import { hash } from "argon2";

export class AccountSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const customer = em.create(Customer, {
      name: "Administrator",
    });

    em.create(Client, {
      _id: "admin",
      customer,
      clientName: "Administrator",
      clientSecret: "admin",
      grantTypes: [GrantType.AuthenticationCode, GrantType.RefreshToken],
      responseTypes: [ResponseType.Code],
      scopes: [
        Scope.OpenId,
        Scope.Profile,
        Scope.Email,
        Scope.Phone,
        Scope.Address,
        Scope.OfflineAccess,
      ],
      redirectUris: ["http://localhost:3000"],
    });

    em.create(Account, {
      primaryEmail: "admin@localhost",
      password: await hash("admin"),
      profile: {
        givenName: "Administrator",
        familyName: "Administrator",
      },
      customer,
    });
  }
}
