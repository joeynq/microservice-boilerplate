import { Account, Client, Resource } from "@domain/oidc/entities";
import {
  ClientAuthMethod,
  GrantType,
  ResponseType,
  Scope,
} from "@domain/oidc/value-objects";
import { EntityManager } from "@mikro-orm/core";
import { Seeder } from "@mikro-orm/seeder";
import { hash } from "argon2";

export class AccountSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const { nanoid } = await import("nanoid");

    em.create(Resource, {
      identifier: "http://localhost:8080/admin",
      name: "oidc-server-admin",
      displayName: "OIDC Server",
      secret: nanoid(),
    });

    em.create(Resource, {
      identifier: "http://localhost:8080/api",
      name: "oidc-server-public",
      displayName: "OIDC Server",
      secret: nanoid(),
    });

    em.create(Client, {
      _id: "admin",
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
      redirectUris: ["http://localhost:5173/auth/callback"],
      tokenEndpointAuthMethod: ClientAuthMethod.None,
      webhook: {},
    });

    em.create(Account, {
      primaryEmail: "admin@localhost.com",
      password: await hash("2022@TiTan"),
    });
  }
}
