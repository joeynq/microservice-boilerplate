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

export interface InteractionResult {
  /** @format url */
  continue_uri?: string;
}

export type PromptName =
  | "login"
  | "consent"
  | "select_account"
  | "create"
  | "email_verification"
  | "none";

export interface RegisterPayload {
  /** @format email */
  email?: string;
  /** @minLength 1 */
  password: string;
  profile?: Profile;
}

export type Profile = Record<string, any>;

export interface VerifyPayload {
  /**
   * @format email
   * @minLength 1
   */
  email: string;
  /** @minLength 1 */
  password: string;
}

export interface LoginPayload {
  /**
   * @format email
   * @minLength 1
   */
  email: string;
  /** @minLength 1 */
  password: string;
  remember?: boolean;
}

export interface OidcChangeInteractionPayload {
  prompt?: PromptName;
}

export interface OidcResendVerificationPayload {
  email?: string;
}
