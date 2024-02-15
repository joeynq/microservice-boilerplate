import { Field, Int, ObjectType } from "type-graphql";
import { DayOfWeek } from "../enums";

@ObjectType()
export class ProjectSetting {
  @Field(() => Int)
  durationWk?: number = 2;

  @Field(() => DayOfWeek)
  startDow?: DayOfWeek = DayOfWeek.Monday;

  @Field(() => DayOfWeek)
  planningDow?: DayOfWeek = DayOfWeek.Friday;

  @Field()
  dailyMeetingAt?: string = "09:00";

  @Field()
  dailyMeetingDuration?: number = 15; // in minutes

  @Field()
  defaultTotalPointsPerMember?: number;
}
