/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface CustomerDetails {
  _id?: string;
  clients?: Client[];
}

export interface Client {
  /** @minLength 1 */
  id: string;
  /** @minLength 1 */
  application_type: "web" | "native";
  /** @minLength 1 */
  client_name: string;
  /** @minLength 1 */
  client_id: string;
  /** @minLength 1 */
  client_secret: string;
  client_uri?: string;
  contacts?: object;
  default_acr_values?: string[];
  default_max_age?: number;
  grant_types?: string[];
  id_token_signed_response_alg?: string;
  initiate_login_uri?: string;
  jwks_uri?: string;
  logo_uri?: string;
  policy_uri?: string;
  post_logout_redirect_uris?: string[];
  redirect_uris: string[];
  require_auth_time?: boolean;
  response_types?: (
    | "code"
    | "id_token"
    | "code id_token"
    | "id_token token"
    | "code token"
    | "code id_token token"
    | "none"
  )[];
  /** @minLength 1 */
  scope: string;
  sector_identifier_uri?: string;
  subject_type?: "public" | "pairwise";
  token_endpoint_auth_method?:
    | "client_secret_basic"
    | "client_secret_post"
    | "client_secret_jwt"
    | "private_key_jwt"
    | "tls_client_auth"
    | "self_signed_tls_client_auth"
    | "none";
  tos_uri?: string;
  user_info_signed_response_alg?: string;
  [key: string]: any;
}

export interface SingleCustomerDetails {
  data?: CustomerDetails;
}

export interface CustomerSummary {
  _id?: string;
  client_count?: number;
}

export interface ListCustomerSummary {
  data?: CustomerSummary[];
  /**
   * @min 0
   * @multipleOf 1
   */
  total?: number;
  /**
   * @min 1
   * @multipleOf 1
   */
  page?: number;
  /**
   * @min 1
   * @multipleOf 1
   */
  limit?: number;
}

export type SortDirection = "asc" | "desc";

export interface CreateCustomerPayload {
  name?: string;
}

export interface SeeOther {
  /**
   * The error name
   * @minLength 1
   * @default "SEE_OTHER"
   * @example "SEE_OTHER"
   */
  name: string;
  /**
   * An error message
   * @minLength 1
   */
  message: string;
  /**
   * The status code of the exception
   * @default 303
   * @example 303
   */
  status: number;
  /** A list of related errors */
  errors?: GenericError[];
  /** The stack trace (only in development mode) */
  stack?: string;
}

export interface GenericError {
  /**
   * The error name
   * @minLength 1
   */
  name: string;
  /**
   * An error message
   * @minLength 1
   */
  message: string;
  [key: string]: any;
}

export interface LoginPayload {
  /**
   * @format email
   * @minLength 1
   */
  email: string;
  /** @minLength 1 */
  password: string;
}

export interface RegisterPayload {
  /** @format email */
  email?: string;
  /** @minLength 1 */
  password: string;
  profile?: Profile;
}

export type Profile = Record<string, any>;

export interface CustomerGetPaginatedParams {
  /**
   * Page number.
   * @min 0
   * @multipleOf 1
   * @default 0
   */
  page?: number;
  /**
   * Number of objects per page.
   * @min 1
   * @multipleOf 1
   * @default 20
   */
  size?: number;
  sort?: Record<string, SortDirection>;
  keyword?: string;
}
