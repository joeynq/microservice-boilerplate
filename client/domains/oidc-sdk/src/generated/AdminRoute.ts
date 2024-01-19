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

import {
  CreateCustomerPayload,
  CustomerDetails,
  CustomerGetPaginatedParams,
  ListCustomerSummary,
  SingleCustomerDetails,
} from "./data-contracts";

export interface AdminRoutes {
  "/customers/{customerId}": {
    get: {
      request: {
        path: {
          customerId: string;
        };
      };
      responses: {
        "200": SingleCustomerDetails;
      };
    };
    delete: {
      request: {
        path: {
          customerId: string;
        };
      };
      responses: {
        "204": undefined;
      };
    };
  };
  "/customers": {
    get: {
      request: {
        query: CustomerGetPaginatedParams;
      };
      responses: {
        "200": ListCustomerSummary;
      };
    };
    post: {
      request: {
        body?: CreateCustomerPayload;
      };
      responses: {
        "201": {
          data?: CustomerDetails;
        };
      };
    };
  };
  "/customers/{customerId}/attributes/status": {
    put: {
      request: {
        path: {
          customerId: string;
        };
      };
      responses: {};
    };
  };
}
