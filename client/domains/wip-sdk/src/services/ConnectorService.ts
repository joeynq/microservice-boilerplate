import { BaseGraphQLService, SdkFunctionWrapper } from "@ui/api";
import { GraphQLClient } from "graphql-request";
import { ConnectorInit, Sdk, getSdk } from "../generated/api.js";

export class ConnectorService extends BaseGraphQLService<Sdk> {
  constructor(client: GraphQLClient, withWrapper?: SdkFunctionWrapper) {
    super(client, getSdk, withWrapper);
  }
  async getConnectors() {
    const response = await this.sdk.getSupportConnectors();
    return response.connectors;
  }
  async fetchProjects(connectorName: string, initials: ConnectorInit) {
    const response = await this.sdk.getProjectsFromSource({
      connector: connectorName,
      init: initials,
    });
    return response.fetchProjects;
  }
}
