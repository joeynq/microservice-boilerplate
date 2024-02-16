import { Client } from "@domain/oidc/entities";
import { wrap } from "@mikro-orm/core";
import { AutoMap, Resource } from "@module/infra";
import { AdapterModel } from "@tsed/adapters";
import {
  AdditionalProperties,
  CollectionOf,
  Enum,
  Name,
  Property,
  Required,
} from "@tsed/schema";

type ResponseType =
  | "code"
  | "id_token"
  | "code id_token"
  | "id_token token"
  | "code token"
  | "code id_token token"
  | "none";

type SigningAlgorithmWithNone =
  | "HS256"
  | "HS384"
  | "HS512"
  | "PS256"
  | "PS384"
  | "PS512"
  | "ES256"
  | "ES256K"
  | "ES384"
  | "ES512"
  | "EdDSA"
  | "RS256"
  | "RS384"
  | "RS512";

const { MapValue, MapTarget } = AutoMap(Client, {
  beforeMap: (source) => wrap(source).toJSON(),
  casing: { from: "camel", to: "snake" }, // todo: this feature is not implemented yet
});

@AdditionalProperties(true)
@MapTarget()
@Resource("Client")
export class ClientDTO implements AdapterModel {
  @Name("id")
  @Required()
  @MapValue()
  _id: string;

  @Enum("web", "native")
  @Required()
  @MapValue("applicationType")
  application_type: "web" | "native";

  @Property()
  @Required()
  @MapValue("clientName")
  client_name: string;

  @Property()
  @Required()
  @MapValue("_id")
  client_id: string;

  @Property()
  @Required()
  @MapValue("clientSecret")
  client_secret: string;

  @Property()
  @MapValue("clientUri", { nullable: true })
  client_uri?: string;

  @CollectionOf(String, { nullable: true, isArray: true })
  @MapValue("contacts")
  contacts?: string[];

  @CollectionOf(String)
  @MapValue("defaultAcrValues", { nullable: true, isArray: true })
  default_acr_values?: string[];

  @Property()
  @MapValue("defaultMaxAge", { nullable: true })
  default_max_age?: number;

  @CollectionOf(String)
  @MapValue("grantTypes", { isArray: true, nullable: true })
  grant_types?: string[];

  @Property()
  @MapValue("idTokenSignedResponseAlg", { nullable: true })
  id_token_signed_response_alg?: SigningAlgorithmWithNone;

  @Property()
  @MapValue("initiateLoginUri", { nullable: true })
  initiate_login_uri?: string;

  @Property()
  @MapValue("jwksUri", { nullable: true })
  jwks_uri?: string;

  @Property()
  @MapValue("logoUri", { nullable: true })
  logo_uri?: string;

  @Property()
  @MapValue("policyUri", { nullable: true })
  policy_uri?: string;

  @CollectionOf(String)
  @MapValue("postLogoutRedirectUris", { nullable: true, isArray: true })
  post_logout_redirect_uris?: string[];

  @CollectionOf(String)
  @Required()
  @MapValue("redirectUris", { isArray: true })
  redirect_uris: string[];

  @Property()
  @MapValue("requireAuthTime", { nullable: true })
  require_auth_time?: boolean;

  @Enum(
    "code",
    "id_token",
    "code id_token",
    "id_token token",
    "code token",
    "code id_token token",
    "none",
  )
  @CollectionOf(String)
  @MapValue("responseTypes", { nullable: true, isArray: true })
  response_types?: ResponseType[];

  @Property()
  @Required()
  @MapValue("scopes", { parse: (value) => value?.join(" ") || "" })
  scope: string;

  @Property()
  @MapValue("sectorIdentifierUri", { nullable: true })
  sector_identifier_uri?: string;

  @Enum("public", "pairwise")
  @MapValue("subjectType", { nullable: true })
  subject_type?: "public" | "pairwise";

  @Enum(
    "client_secret_basic",
    "client_secret_post",
    "client_secret_jwt",
    "private_key_jwt",
    "tls_client_auth",
    "self_signed_tls_client_auth",
    "none",
  )
  @MapValue("tokenEndpointAuthMethod", { nullable: true })
  token_endpoint_auth_method?:
    | "client_secret_basic"
    | "client_secret_post"
    | "client_secret_jwt"
    | "private_key_jwt"
    | "tls_client_auth"
    | "self_signed_tls_client_auth"
    | "none" = "none";

  @Property()
  @MapValue("tosUri", { nullable: true })
  tos_uri?: string;

  @Property()
  @MapValue("userInfoSignedResponseAlg", { nullable: true })
  user_info_signed_response_alg?: SigningAlgorithmWithNone;

  @Property()
  @MapValue("webhook.account", { nullable: true })
  account_webhook?: string;

  [key: string]: unknown;

  toPlainObject() {
    return Object.assign({}, this);
  }
}
