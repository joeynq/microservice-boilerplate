import { Paging, SortDirection } from "@module/infra";
import { Field, ID, InputType, Int, registerEnumType } from "type-graphql";

type IPaging = (typeof Paging)["prototype"];

@InputType()
export class ProjectFilter {
  @Field(() => ID, { nullable: true })
  memberId?: string;

  @Field(() => ID, { nullable: true })
  ownerId?: string;

  @Field(() => ID, { nullable: true })
  leaderId?: string;

  @Field(() => String, { nullable: true })
  keyword?: string;
}

@InputType()
export class ProjectPaging implements IPaging {
  @Field(() => Int, { defaultValue: 1 })
  page: number = 1;

  @Field(() => Int)
  size: number = 10;

  @Field(() => [String], { nullable: true })
  sort?: Map<string, SortDirection> | undefined;

  @Field(() => Int)
  get offset(): number {
    return (this.page - 1) * this.size;
  }

  @Field(() => Int)
  get limit(): number {
    return this.size;
  }
}

registerEnumType(SortDirection, {
  name: "SortDirection",
});
