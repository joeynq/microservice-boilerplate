import { Type } from "@tsed/core";
import {
  BaseConnectionConfig,
  ConnectorOptions,
  IConnection,
  IConnectorAdapter,
  ProjectData,
} from "./IConnector";

export abstract class BaseConnector<
  Config extends BaseConnectionConfig = BaseConnectionConfig,
> implements IConnectorAdapter<Config>
{
  public abstract config: ConnectorOptions;
  public abstract connectionType: Type<IConnection<Config>>;

  public createConnection(options: Config): IConnection<Config> {
    return new this.connectionType(options);
  }
}

type SupportedEndpoint = "projects" | "tasks";

export abstract class BaseConnection<
  Config extends BaseConnectionConfig = BaseConnectionConfig,
> implements IConnection<Config>
{
  constructor(
    public config: Config,
    public connectorMetadata: ConnectorOptions,
  ) {}

  protected getUrl(endpoint: SupportedEndpoint, params?: Record<string, any>) {
    const searchParams = new URLSearchParams(params);

    const url = new URL(this.config.baseUrl);
    url.pathname = `${this.connectorMetadata.endpointPrefix}${this.connectorMetadata.endpoints[endpoint]}`;
    url.search = searchParams.toString();

    return url;
  }

  public abstract getAuthorizationHeader(): string;
  public abstract fetchProjects<T>(args: T): Promise<ProjectData[]>;
}
