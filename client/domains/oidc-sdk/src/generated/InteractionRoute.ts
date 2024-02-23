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
  InteractionResult,
  LoginPayload,
  OidcChangeInteractionPayload,
  OidcResendVerificationPayload,
  RegisterPayload,
  VerifyPayload,
} from "./data-contracts";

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
  "/{uid}/change-interaction": {
    post: {
      request: {
        path: {
          uid: string;
        };
        body?: OidcChangeInteractionPayload;
      };
      responses: {
        "200": InteractionResult;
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
        "201": InteractionResult;
      };
    };
  };
  "/{uid}/resend-verification": {
    post: {
      request: {
        path: {
          uid: string;
        };
        body?: OidcResendVerificationPayload;
      };
      responses: {
        "204": undefined;
      };
    };
  };
  "/{uid}/verify-email": {
    post: {
      request: {
        path: {
          uid: string;
        };
        body?: VerifyPayload;
      };
      responses: {
        "204": undefined;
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
        "200": InteractionResult;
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
