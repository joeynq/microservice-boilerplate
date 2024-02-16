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

export interface LoginPayload {
  /**
   * @format email
   * @minLength 1
   */
  email: string;
  /** @minLength 1 */
  password: string;
}

export interface Account {
  id?: string;
  /** @format email */
  email?: string;
  email_verified?: boolean;
  phone_number?: string;
  phone_number_verified?: boolean;
  updated_at?: string;
  profile?: Record<string, any>;
}

export interface RegisterPayload {
  /** @format email */
  email?: string;
  /** @minLength 1 */
  password: string;
  profile?: Profile;
}

export type Profile = Record<string, any>;
