import { DayOfWeek } from "@domain/shared";
import { registerEnumType } from "type-graphql";
import { MemberPosition, MembershipStatus } from "@domain/wip/value-objects";

export { DayOfWeek, MemberPosition, MembershipStatus };

registerEnumType(DayOfWeek, {
  name: "DayOfWeek", // Mandatory
});

registerEnumType(MemberPosition, {
  name: "MemberPosition", // Mandatory
});

registerEnumType(MembershipStatus, {
  name: "MembershipStatus", // Mandatory
});
