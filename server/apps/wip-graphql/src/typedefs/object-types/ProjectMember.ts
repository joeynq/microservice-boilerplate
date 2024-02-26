import { AutoMap } from "@module/infra";
import { Field, ID, ObjectType } from "type-graphql";
import { Membership as MembershipEntity } from "@domain/wip/entities";
import { MemberPosition, MembershipStatus } from "../enums";
import { wrap } from "@mikro-orm/core";

const { MapTarget, MapValue } = AutoMap(MembershipEntity, {
  beforeMap: (source) => {
    return wrap(source).toPOJO();
  },
});

@ObjectType()
@MapTarget()
export class ProjectMember {
  @Field(() => ID)
  @MapValue("member.identifier")
  id: string;

  @Field({ nullable: true })
  @MapValue("member.firstName", { nullable: true })
  firstName?: string;

  @Field({ nullable: true })
  @MapValue("member.lastName", { nullable: true })
  lastName?: string;

  @Field({ nullable: true })
  @MapValue("member.email", { nullable: true })
  email?: string;

  @Field(() => MemberPosition, { nullable: true })
  @MapValue("member.position", { nullable: true })
  position?: MemberPosition;

  @Field()
  @MapValue("isLead")
  isLeader?: boolean = false;

  @Field()
  @MapValue("isOwner")
  isProductOwner?: boolean = false;

  @Field(() => MembershipStatus)
  @MapValue("membership")
  membershipStatus?: MembershipStatus = MembershipStatus.Invited;
}
