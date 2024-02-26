import { type GraphQLClient } from "graphql-request";

export abstract class BaseGraphQLService<T> {
  protected sdk: T;

  constructor(
    client: GraphQLClient,
    getSdk: (client: GraphQLClient) => T,
  ) {
    this.sdk = getSdk(client);
  }
}
