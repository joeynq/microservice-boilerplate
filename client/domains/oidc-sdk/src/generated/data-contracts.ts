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

export namespace Schemas {
  export const CustomerDetailsSchema = {
    $id: "http://example.com/schemas/customer_details.json",
    type: "object",
    properties: { _id: { type: "string" }, clients: { type: "array", items: { $ref: "client.json" } } },
  } as const;

  export const ClientSchema = {
    $id: "http://example.com/schemas/client.json",
    type: "object",
    properties: {
      id: { type: "string", minLength: 1 },
      application_type: { type: "string", enum: ["web", "native"], minLength: 1 },
      client_name: { type: "string", minLength: 1 },
      client_id: { type: "string", minLength: 1 },
      client_secret: { type: "string", minLength: 1 },
      client_uri: { type: "string" },
      contacts: { type: "object", items: { type: "string" } },
      default_acr_values: { type: "array", items: { type: "string" } },
      default_max_age: { type: "number" },
      grant_types: { type: "array", items: { type: "string" } },
      id_token_signed_response_alg: { type: "string" },
      initiate_login_uri: { type: "string" },
      jwks_uri: { type: "string" },
      logo_uri: { type: "string" },
      policy_uri: { type: "string" },
      post_logout_redirect_uris: { type: "array", items: { type: "string" } },
      redirect_uris: { type: "array", items: { type: "string" } },
      require_auth_time: { type: "boolean" },
      response_types: {
        type: "array",
        items: {
          type: "string",
          enum: ["code", "id_token", "code id_token", "id_token token", "code token", "code id_token token", "none"],
        },
      },
      scope: { type: "string", minLength: 1 },
      sector_identifier_uri: { type: "string" },
      subject_type: { type: "string", enum: ["public", "pairwise"] },
      token_endpoint_auth_method: {
        type: "string",
        enum: [
          "client_secret_basic",
          "client_secret_post",
          "client_secret_jwt",
          "private_key_jwt",
          "tls_client_auth",
          "self_signed_tls_client_auth",
          "none",
        ],
      },
      tos_uri: { type: "string" },
      user_info_signed_response_alg: { type: "string" },
    },
    additionalProperties: true,
    required: ["id", "application_type", "client_name", "client_id", "client_secret", "redirect_uris", "scope"],
  } as const;

  export const SingleCustomerDetailsSchema = {
    $id: "http://example.com/schemas/single_customer_details.json",
    type: "object",
    properties: { data: { $ref: "#/components/schemas/CustomerDetails" } },
  } as const;

  export const CustomerSummarySchema = {
    $id: "http://example.com/schemas/customer_summary.json",
    type: "object",
    properties: { _id: { type: "string" }, client_count: { type: "number" } },
  } as const;

  export const ListCustomerSummarySchema = {
    $id: "http://example.com/schemas/list_customer_summary.json",
    type: "object",
    properties: {
      data: { type: "array", items: { $ref: "customer_summary.json" } },
      total: { type: "number", minimum: 0, multipleOf: 1 },
      page: { type: "number", minimum: 1, multipleOf: 1 },
      limit: { type: "number", minimum: 1, multipleOf: 1 },
    },
  } as const;

  export const SortDirectionSchema = {
    $id: "http://example.com/schemas/sort_direction.json",
    type: "string",
    enum: ["asc", "desc"],
  } as const;

  export const CreateCustomerPayloadSchema = {
    $id: "http://example.com/schemas/create_customer_payload.json",
    type: "object",
    properties: { name: { type: "string" } },
  } as const;

  export const SeeOtherSchema = {
    $id: "http://example.com/schemas/see_other.json",
    type: "object",
    properties: {
      name: { type: "string", description: "The error name", minLength: 1, example: "SEE_OTHER", default: "SEE_OTHER" },
      message: { type: "string", description: "An error message", minLength: 1 },
      status: { type: "number", description: "The status code of the exception", example: 303, default: 303 },
      errors: { type: "array", items: { $ref: "generic_error.json" }, description: "A list of related errors" },
      stack: { type: "string", description: "The stack trace (only in development mode)" },
    },
    required: ["name", "message", "status"],
  } as const;

  export const GenericErrorSchema = {
    $id: "http://example.com/schemas/generic_error.json",
    type: "object",
    properties: {
      name: { type: "string", description: "The error name", minLength: 1 },
      message: { type: "string", description: "An error message", minLength: 1 },
    },
    additionalProperties: true,
    required: ["name", "message"],
  } as const;

  export const LoginPayloadSchema = {
    $id: "http://example.com/schemas/login_payload.json",
    type: "object",
    properties: {
      email: { type: "string", format: "email", minLength: 1 },
      password: { type: "string", minLength: 1 },
    },
    required: ["email", "password"],
  } as const;

  export const CustomerGetPaginatedParamsSchema = {
    $id: "http://example.com/schemas/customer_get_paginated_params.json",
    type: "object",
    properties: {
      page: { description: "Page number.", type: "number", default: 0, minimum: 0, multipleOf: 1 },
      size: { description: "Number of objects per page.", type: "number", default: 20, minimum: 1, multipleOf: 1 },
      sort: { type: "object", additionalProperties: { $ref: "sort_direction.json" } },
      keyword: { type: "string" },
    },
  } as const;
}
