import { Customer, CustomerSetting } from "@domain/oidc/entities";
import { EntityManager } from "@mikro-orm/core";
import { Seeder } from "@mikro-orm/seeder";

export class ProfileSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const customers = await em.find(Customer, {});

    customers.forEach((customer) => {
      em.create(CustomerSetting, {
        name: "profile",
        schema: {
          $id: "/profile",
          type: "object",
          properties: {
            givenName: {
              type: "string",
              title: "Given name",
              description: "The given name for the End-User.",
              minLength: 1,
              maxLength: 32,
            },
            familyName: {
              type: "string",
              title: "Family name",
              description: "The family name for the End-User.",
              minLength: 1,
              maxLength: 32,
            },
          },
        },
        customer,
      });
    });
  }
}
