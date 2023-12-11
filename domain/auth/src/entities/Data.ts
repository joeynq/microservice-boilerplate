import { BaseEntity } from "@domain/shared";
import { Entity, Property } from "@mikro-orm/core";

@Entity({ abstract: true })
export abstract class Data extends BaseEntity {
  abstract kind:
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
  jti!: string;

  @Property()
  exp!: number;

  @Property()
  iat!: number;
}
