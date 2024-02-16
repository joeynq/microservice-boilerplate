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

import { Account, LoginPayload, RegisterPayload } from "./data-contracts";

export interface InteractionRoutes {
  "/{uid}": {
    get: {
      request: {
        path: {
          uid: string;
        };
      };
      responses: {
        "200": void;
      };
    };
  };
  "/{uid}/{interaction}": {
    get: {
      request: {
        path: {
          uid: string;
          interaction: string;
        };
      };
      responses: {
        "200": void;
      };
    };
  };
  "/{uid}/login": {
    post: {
      request: {
        path: {
          uid: string;
        };
        body?: LoginPayload;
      };
      responses: {
        "200": void;
      };
    };
  };
  "/{uid}/register": {
    post: {
      request: {
        path: {
          uid: string;
        };
        body?: RegisterPayload;
      };
      responses: {
        "201": Account;
      };
    };
  };
  "/{uid}/confirm": {
    post: {
      request: {
        path: {
          uid: string;
        };
      };
      responses: {
        "200": void;
      };
    };
  };
}
