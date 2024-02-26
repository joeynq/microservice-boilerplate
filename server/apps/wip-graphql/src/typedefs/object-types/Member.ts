import { AutoMap } from "@module/infra";
import { Field, ID, ObjectType } from "type-graphql";
import { Member as MemberEntity } from "@domain/wip/entities";
import { MemberPosition } from "../enums";
import { wrap } from "@mikro-orm/core";

const { MapTarget, MapValue } = AutoMap(MemberEntity, {
  beforeMap: (source) => {
    return wrap(source).toJSON();
  },
});

@ObjectType()
@MapTarget()
export class Member {
  @Field(() => ID)
  @MapValue("identifier")
  id: string;

  @Field({ nullable: true })
  @MapValue("firstName", { nullable: true })
  firstName?: string;

  @Field({ nullable: true })
  @MapValue("lastName", { nullable: true })
  lastName?: string;

  @Field({ nullable: true })
  @MapValue("email", { nullable: true })
  email?: string;

  @Field(() => MemberPosition, { nullable: true })
  @MapValue("position", { nullable: true })
  position?: MemberPosition;
}
