import { Thing } from "@domain/shared";
import {
  type Dictionary,
  Embedded,
  Entity,
  Enum,
  Property,
  types,
} from "@mikro-orm/core";
import {
  ApplicationType,
  ClientAuthMethod,
  GrantType,
  Group,
  Jwk,
  ResponseType,
  Scope,
  SigningAlgorithmWithNone,
  SubjectTypes,
} from "../value-objects";
import { Webhook } from "./Webhook";

@Entity()
export class Client extends Thing {
  @Property({ default: Group.Client })
  group: Group = Group.Client;

  @Property()
  identifier: string;

  @Enum({ items: () => ApplicationType, default: ApplicationType.Web })
  applicationType?: ApplicationType = ApplicationType.Web;

  @Property()
  clientName!: string;

  @Property({ nullable: true })
  clientSecret?: string;

  @Property({ nullable: true, length: 255 })
  clientUri?: string;

  @Property({ type: types.json })
  contacts?: string[] = [];

  @Property({ nullable: true, type: types.json })
  defaultAcrValues?: string[];

  @Property({ nullable: true })
  defaultMaxAge?: number;

  @Property({ type: types.json, nullable: true })
  jwks?: Jwk[];

  @Enum({
    array: true,
    items: () => GrantType,
    default: [GrantType.AuthenticationCode],
  })
  grantTypes?: GrantType[] = [GrantType.AuthenticationCode];

  @Enum({ items: () => SigningAlgorithmWithNone, nullable: true })
  idTokenSignedResponseAlg?: SigningAlgorithmWithNone;

  @Property({ nullable: true, length: 255 })
  initiateLoginUri?: string;

  @Property({ nullable: true, length: 255 })
  jwksUri?: string;

  @Property({ nullable: true, length: 255 })
  logoUri?: string;

  @Property({ nullable: true, length: 255 })
  policyUri?: string;

  @Property({ default: [] })
  postLogoutRedirectUris?: string[] = [];

  @Property({ nullable: true, length: 255 })
  redirectUris?: string[];

  @Property({ default: false })
  requireAuthTime?: boolean = false;

  @Enum({
    items: () => ResponseType,
    array: true,
    default: [ResponseType.Code],
  })
  responseTypes?: ResponseType[] = [ResponseType.Code];

  @Enum({ items: () => Scope, array: true, default: [Scope.OpenId] })
  scopes?: Scope[] = [Scope.OpenId];

  @Property({ nullable: true, length: 255 })
  sectorIdentifierUri?: string;

  @Enum({ items: () => SubjectTypes, nullable: true })
  subjectType?: SubjectTypes;

  @Enum({ items: () => ClientAuthMethod, nullable: true })
  tokenEndpointAuthMethod?: ClientAuthMethod;

  @Property({ nullable: true, length: 255 })
  tosUri?: string;

  @Enum({ items: () => SigningAlgorithmWithNone, nullable: true })
  userInfoSignedResponseAlg?: SigningAlgorithmWithNone;

  @Embedded({ entity: () => Webhook, nullable: true })
  webhook?: Webhook;

  @Property({ nullable: true, type: types.json })
  data?: Dictionary<any>;
}
