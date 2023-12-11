import { BaseEntity } from "@domain/shared";
import { Entity, Enum, Property } from "@mikro-orm/core";

@Entity({ abstract: true })
export abstract class Data extends BaseEntity {
  @Property()
  jti!: string;

  @Enum()
  kind!:
    | "AccessToken"
    | "AuthorizationCode"
    | "RefreshToken"
    | "ClientCredentials"
    | "InitialAccessToken"
    | "RegistrationAccessToken"
    | "DeviceCode"
    | "Session"
    | "Interaction"
    | "ReplayDetection"
    | "PushedAuthorizationRequest";

  @Property()
  exp!: number;

  @Property()
  iat!: number;
}
