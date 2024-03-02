import { ProjectData } from "@domain/wip/dto";
import { Field, InputType } from "type-graphql";

@InputType()
class ProjectCreateSetting {
  @Field(() => String)
  pmsProvider: string;

  @Field(() => String)
  taskUrlPattern: string;

  @Field(() => String)
  pmsEndpoint: string;
}

@InputType()
export class ProjectCreate implements Omit<ProjectData, "ownerId"> {
  @Field(() => String)
  name: string;

  @Field(() => ProjectCreateSetting, { nullable: true })
  settings?: ProjectCreateSetting;
}
