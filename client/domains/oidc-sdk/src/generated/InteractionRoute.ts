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

import { LoginPayload, RegisterPayload } from "./data-contracts";

export interface InteractionRoutes {
  "/{uid}/{name}": {
    get: {
      request: {
        path: {
          uid: string;
          name: object;
        };
      };
      responses: {
        "200": void;
      };
    };
    post: {
      request: {
        path: {
          uid: string;
          name: string;
        };
        body?: LoginPayload;
      };
      responses: {
        "200": void;
      };
    };
  };
  "/{uid}/{name}/register": {
    post: {
      request: {
        path: {
          uid: string;
          name: string;
        };
        body?: RegisterPayload;
      };
      responses: {
        "200": void;
      };
    };
  };
}
