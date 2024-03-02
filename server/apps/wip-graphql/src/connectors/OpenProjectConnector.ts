import {
  ProjectData,
  BaseConnector,
  BasicTokenConnection,
  BasicTokenConnectionConfig,
  ConnectorOptions,
} from "../modules/connector";

interface ConnectionOptions extends BasicTokenConnectionConfig {}

class OpenProjectConnection extends BasicTokenConnection<ConnectionOptions> {
  public async fetchProjects(args: any) {
    const response = await fetch(this.getUrl("projects", args), {
      headers: {
        Authorization: this.getAuthorizationHeader(),
      },
    });

    const data = <{ _embedded: { elements: ProjectData[] } }>(
      await response.json()
    );

    return data._embedded.elements;
  }
}

export class OpenProjectConnector extends BaseConnector<ConnectionOptions> {
  public connectionType = OpenProjectConnection;
  public config: ConnectorOptions = {
    name: "open-project",
    title: "Open Project",
    description: "Open Project Connector",
    logoUrl:
      "https://www.openproject.org/assets/images/press/openproject-icon-white-blue-background-e86e5cd0.svg",
    presetUserName: "apikey",
    presetBaseUrl: "https://community.openproject.org",
    taskUrlPattern: "/projects/{projectId}/work_packages/{taskId}",
    endpointPrefix: "/api/v3",
    endpoints: {
      projects: "/projects",
      tasks: "/tasks",
    },
  };
}
