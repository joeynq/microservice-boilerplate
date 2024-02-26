import { AutoMap } from "@module/infra";
import { Field, ID, ObjectType } from "type-graphql";
import { Member as MemberEntity } from "@domain/wip/entities";
import { MemberPosition } from "../enums";
import { wrap } from "@mikro-orm/core";

const { MapTarget, MapValue } = AutoMap(MemberEntity, {
  beforeMap: (source) => {
    return wrap(source).toPOJO();
  },
});

@ObjectType()
@MapTarget()
export class Member {
  @Field(() => ID)
  @MapValue("identifier")
  id: string;

  @Field()
  @MapValue("firstName")
  firstName: string;

  @Field()
  @MapValue("lastName")
  lastName: string;

  @Field()
  @MapValue("email")
  email: string;

  @Field(() => MemberPosition, { nullable: true })
  @MapValue("position")
  position?: MemberPosition;
}
