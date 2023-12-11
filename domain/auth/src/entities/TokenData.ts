import { Entity, Enum, ManyToOne, Property, type Ref } from "@mikro-orm/core";
import { Data } from "./Data";
import { Account } from "./Account";
import { Client } from "./Client";

@Entity({
  discriminatorColumn: "kind",
  abstract: true,
})
export abstract class TokenData extends Data {
  @Enum()
  kind!:
    | "AccessToken"
    | "AuthorizationCode"
    | "RefreshToken"
    | "ClientCredentials"
    | "InitialAccessToken"
    | "RegistrationAccessToken"
    | "DeviceCode"
    | "PushedAuthorizationRequest";

  @Property()
  format!: string;

  @ManyToOne(() => Account)
  account!: Ref<Account>;

  @ManyToOne(() => Client)
  client!: Ref<Client>;

  @Property()
  aud!: string[];

  @Property()
  authTime!: number;

  @Property()
  claims!: object;

  @Property()
  expiresWithSession!: boolean;

  @Property()
  grantId!: string;

  @Property({ nullable: true })
  extra?: object;

  @Property({ nullable: true })
  codeChallenge?: string;

  @Property({ nullable: true })
  codeChallengeMethod?: string;

  @Property({ nullable: true })
  sessionUid?: string;

  @Property({ nullable: true })
  nonce?: string;

  @Property({ nullable: true })
  redirectUri?: string;

  @Property({ nullable: true })
  acr?: string;

  @Property({ nullable: true })
  amr?: string[];

  @Property({ nullable: true })
  scope!: string;

  @Property()
  sid!: string;

  @Property({ nullable: true })
  "x5t#S256"?: string;

  @Property({ nullable: true })
  jkt?: string;
}
