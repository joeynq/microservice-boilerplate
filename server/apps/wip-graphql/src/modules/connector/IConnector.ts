export interface BaseConnectionConfig extends Record<string, any> {
  baseUrl: string;
}

export interface ConnectorOptions {
  name: string;
  title: string;
  description?: string;
  logoUrl?: string;
  presetUserName?: string;
  presetBaseUrl: string;
  taskUrlPattern: `/${string}`;
  endpointPrefix: `/${string}`;
  endpoints: {
    projects: `/${string}`;
    tasks: `/${string}`;
  };
}

export interface ProjectData {
  name: string;
  id: string;
}

export interface IConnection<
  Config extends BaseConnectionConfig = BaseConnectionConfig,
> {
  config: Config;
  connectorMetadata: ConnectorOptions;
  getAuthorizationHeader(): string;
  fetchProjects<T extends Record<string, any>>(args: T): Promise<ProjectData[]>;
}

export interface IConnectorAdapter<
  Config extends BaseConnectionConfig = BaseConnectionConfig,
> {
  config: ConnectorOptions;
  createConnection(options: Config): IConnection<Config>;
}
