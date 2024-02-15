import { Field, ID, ObjectType } from "type-graphql";
import { MemberPosition, MembershipStatus } from "../enums";

@ObjectType()
export class Member {
  @Field(() => ID)
  identifier: string;

  @Field()
  firstName: string;

  @Field()
  lastName: string;

  @Field()
  email: string;

  @Field(() => MemberPosition, { nullable: true })
  position?: MemberPosition;

  @Field()
  isLeader?: boolean = false;

  @Field()
  isProductOwner?: boolean = false;

  @Field(() => MembershipStatus)
  membershipStatus?: MembershipStatus = MembershipStatus.Invited;
}
