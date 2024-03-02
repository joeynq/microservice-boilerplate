import { Field, InputType } from "type-graphql";

@InputType()
export class ConnectorInit {
  @Field(() => String)
  public baseUrl: string;

  @Field(() => String)
  public username: string;

  @Field(() => String)
  public password: string;
}
