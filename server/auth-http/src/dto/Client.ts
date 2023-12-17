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

@AdditionalProperties(true)
export class ClientData {
  @Enum("web", "native")
  @Required()
  application_type: "web" | "native";

  @Property()
  @Required()
  client_name: string;

  @Property()
  @Required()
  client_id: string;

  @Property()
  @Required()
  client_secret: string;

  @Property()
  client_uri?: string;

  @CollectionOf(String)
  contacts?: string[];

  @CollectionOf(String)
  default_acr_values?: string[];

  @Property()
  default_max_age?: number;

  @CollectionOf(String)
  grantTypes?: string[];

  @Property()
  id_token_signed_response_alg?: SigningAlgorithmWithNone;

  @Property()
  initiate_login_uri?: string;

  @Property()
  jwks_uri?: string;

  @Property()
  logo_uri?: string;

  @Property()
  policy_uri?: string;

  @CollectionOf(String)
  post_logout_redirect_uris?: string[];

  @CollectionOf(String)
  @Required()
  redirect_uris: string[];

  @Property()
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
  responseTypes?: ResponseType[];

  @Property()
  @Required()
  scope: string;

  @Property()
  sector_identifier_uri?: string;

  @Enum("public", "pairwise")
  subjectType?: "public" | "pairwise";

  @Enum(
    "client_secret_basic",
    "client_secret_post",
    "client_secret_jwt",
    "private_key_jwt",
    "tls_client_auth",
    "self_signed_tls_client_auth",
    "none",
  )
  token_endpoint_auth_method?:
    | "client_secret_basic"
    | "client_secret_post"
    | "client_secret_jwt"
    | "private_key_jwt"
    | "tls_client_auth"
    | "self_signed_tls_client_auth"
    | "none";

  @Property()
  tos_uri?: string;

  @Property()
  user_info_signed_response_alg?: SigningAlgorithmWithNone;

  [key: string]: unknown;
}

@AdditionalProperties(true)
export class Client implements AdapterModel {
  @Name("id")
  @Required()
  _id: string;

  @Property()
  data: ClientData;

  [key: string]: unknown;
}
