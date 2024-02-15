import { DayOfWeek } from "@domain/shared";
import { Embeddable, Enum, Property, types } from "@mikro-orm/core";

@Embeddable()
export class ProjectSetting {
  @Property({ type: types.tinyint, default: 2 })
  durationWk?: number = 2;

  @Enum({ default: DayOfWeek.Monday, items: () => DayOfWeek })
  startDow?: DayOfWeek = DayOfWeek.Monday;

  @Enum({ default: DayOfWeek.Friday, items: () => DayOfWeek })
  planningDow?: DayOfWeek = DayOfWeek.Friday;

  @Property({ default: "09:00" })
  dailyMeetingAt?: string = "09:00";

  @Property({ default: 15 })
  dailyMeetingDuration?: number = 15; // in minutes

  @Property({ nullable: true })
  defaultTotalPointsPerMember?: number;
}
