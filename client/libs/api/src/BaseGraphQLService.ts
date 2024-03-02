import { type GraphQLClient } from "graphql-request";

export type SdkFunctionWrapper = <T>(
  action: (requestHeaders?: Record<string, string>) => Promise<T>,
  operationName: string,
  operationType?: string,
  variables?: any,
) => Promise<T>;

export abstract class BaseGraphQLService<
  T extends { [name: string]: (...args: any[]) => Promise<any> },
> {
  protected sdk: T;

  constructor(
    protected client: GraphQLClient,
    getSdk: (client: GraphQLClient, withWrapper?: SdkFunctionWrapper) => T,
    withWrapper?: SdkFunctionWrapper,
  ) {
    this.sdk = getSdk(client, withWrapper);
  }
}
