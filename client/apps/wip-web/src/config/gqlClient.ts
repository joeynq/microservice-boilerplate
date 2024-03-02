import { GraphQLClient, ResponseMiddleware } from "graphql-request";
import { type GraphQLClientResponse } from "node_modules/graphql-request/src/types.js";

const responseMiddleware: ResponseMiddleware = async <T>(
  response: GraphQLClientResponse<T> | Error,
) => {
  console.log(
    "responseMiddleware",
    JSON.parse(JSON.stringify(response, null, 2)),
  );
  return response;
};

export const gqlClient = new GraphQLClient("http://localhost:8080/graphql", {
  responseMiddleware,
  requestMiddleware: async (request) => {
    console.log(
      "requestMiddleware",
      JSON.parse(JSON.stringify(request, null, 2)),
    );
    return request;
  },
});
