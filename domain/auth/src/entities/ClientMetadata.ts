import {
  Embedded,
  Entity,
  Enum,
  ManyToOne,
  Property,
  types,
} from "@mikro-orm/core";
import {
  ApplicationType,
  ClientAuthMethod,
  GrantType,
  ResponseType,
  Scope,
  SigningAlgorithmWithNone,
  SubjectTypes,
} from "../value-objects";
import { Customer } from "./Customer";
import { Jwk } from "./Jwk";
import { BaseEntity } from "@domain/shared";

@Entity()
export class ClientMetadata extends BaseEntity {
  @ManyToOne(() => Customer)
  customer!: Customer;

  @Enum({ items: () => ApplicationType, default: ApplicationType.Web })
  applicationType?: ApplicationType = ApplicationType.Web;

  @Property()
  clientName!: string;

  @Property({ length: 255 })
  clientId!: string;

  @Property()
  clientSecret!: string;

  @Property({ nullable: true, length: 255 })
  clientUri?: string;

  @Property({ nullable: true, type: types.json })
  contacts?: string[];

  @Property({ nullable: true, type: types.json })
  defaultAcrValues?: string[];

  @Property({ nullable: true })
  defaultMaxAge?: number;

  @Embedded(() => Jwk, { array: true })
  jwks: Jwk[] = [];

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

  @Property()
  redirectUris!: string[];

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

  @Property({ persist: false })
  get scope() {
    return this.scopes?.join(" ") || "";
  }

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
}
