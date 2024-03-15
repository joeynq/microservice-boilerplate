import { GraphQLClient, ResponseMiddleware } from "graphql-request";
import { type GraphQLClientResponse } from "node_modules/graphql-request/src/types.js";

const responseMiddleware: ResponseMiddleware = async <T>(
  response: GraphQLClientResponse<T> | Error,
) => {
  return response;
};

export const gqlClient = new GraphQLClient("http://localhost:8080/graphql", {
  responseMiddleware,
  requestMiddleware: async (request) => {
    return request;
  },
});
