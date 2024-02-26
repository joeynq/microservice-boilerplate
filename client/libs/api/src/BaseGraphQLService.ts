import { type GraphQLClient } from "graphql-request";

export abstract class BaseGraphQLService<T> {
  protected sdk: T;

  constructor(
    protected client: GraphQLClient,
    getSdk: (client: GraphQLClient) => T,
  ) {
    this.sdk = getSdk(client);
  }

  setToken(token: string, type: "Bearer" | "Basic" = "Bearer") {
    this.client.setHeader("Authorization", `${type} ${token}`);
    return this;
  }
}
