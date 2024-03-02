import { ensure } from "@shared/utils";
import { ResolverController } from "@tsed/typegraphql";
import { Arg, Query } from "type-graphql";
import * as connectors from "../connectors";
import { Connector, ConnectorInit, Project } from "../typedefs";

@ResolverController(Connector)
export class ConnectorResolver {
  @Query(() => [Connector])
  async connectors(): Promise<Connector[]> {
    return Object.values(connectors).map((connector) => new connector().config);
  }

  @Query(() => [Project])
  async fetchProjects(
    @Arg("connectorName") connectorName: string,
    @Arg("initials", () => ConnectorInit) initials: ConnectorInit,
  ): Promise<Project[]> {
    const connector = Object.values(connectors)
      .map((Connector) => new Connector())
      .find((connector) => connector.config.name === connectorName);
    ensure(connector, `Connector ${connectorName} not found`);
    const connection = connector.createConnection(initials);
    const projects = await connection.fetchProjects({});

    return projects.map((project) => ({
      id: project.id,
      name: project.name,
      members: [],
    }));
  }
}
