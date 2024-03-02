import { Project as ProjectEntity } from "@domain/wip/entities";
import { AutoMap } from "@module/infra";
import { Field, ID, ObjectType } from "type-graphql";
import { ProjectMember } from "./ProjectMember";
import { ProjectSetting } from "./ProjectSetting";

const { MapTarget, MapValue } = AutoMap(ProjectEntity);

@ObjectType()
@MapTarget()
export class Project {
  @Field(() => ID)
  @MapValue("_id")
  id: string;

  @Field()
  @MapValue()
  name: string;

  @Field({ nullable: true })
  @MapValue("branchUrlPattern", { nullable: true })
  branchUrlPattern?: string;

  @Field(() => ProjectSetting, { nullable: true })
  settings?: ProjectSetting;

  @Field(() => [ProjectMember])
  members: ProjectMember[] = [];

  @Field(() => Date, { nullable: true })
  @MapValue("startDate", { nullable: true })
  startDate?: Date;

  @Field({ nullable: true })
  @MapValue("expectedEndDate", { nullable: true })
  expectedEndDate?: Date;

  @Field({ nullable: true })
  @MapValue("actualEndDate", { nullable: true })
  actualEndDate?: Date;
}
