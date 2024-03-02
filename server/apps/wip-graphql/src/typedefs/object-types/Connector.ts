import { ConnectorOptions } from "../../modules/connector";
import { Field, ObjectType } from "type-graphql";

@ObjectType()
class ConnectorEndpoints {
  @Field(() => String)
  projects: `/${string}`;

  @Field(() => String)
  tasks: `/${string}`;
}

@ObjectType()
export class Connector implements ConnectorOptions {
  @Field(() => String)
  name: string;

  @Field(() => String)
  title: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String, { nullable: true })
  logoUrl?: string;

  @Field(() => String, { nullable: true })
  presetUserName?: string;

  @Field(() => String)
  presetBaseUrl: string;

  @Field(() => String)
  taskUrlPattern: `/${string}`;

  @Field(() => String)
  endpointPrefix: `/${string}`;

  @Field(() => ConnectorEndpoints)
  endpoints: ConnectorEndpoints;
}
