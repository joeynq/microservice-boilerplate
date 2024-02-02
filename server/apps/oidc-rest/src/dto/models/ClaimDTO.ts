import { AutoMap } from "@module/infra";
import { AccountDTO } from "./AccountDTO";
import { AdditionalProperties } from "@tsed/schema";
import { getFullName } from "@shared/utils";

const { MapValue, MapTarget } = AutoMap(AccountDTO);

@AdditionalProperties(true)
@MapTarget()
export class ClaimDTO {
  // standard claims
  @MapValue("_id")
  sub: string;

  // email claims
  @MapValue("email")
  email: string;

  @MapValue()
  email_verified: boolean;

  // phone claims
  @MapValue("phone_number", { nullable: true })
  phone_number?: string;

  @MapValue("phone_number_verified", { nullable: true })
  phone_number_verified?: boolean;

  // address claims
  address?: {
    formatted?: string;
    street_address?: string;
    locality?: string;
    region?: string;
    postal_code?: string;
    country?: string;
  };

  // profile claims
  @MapValue(
    (source) =>
      getFullName(
        source.profile?.["given_name"],
        source.profile?.["family_name"],
      ) || undefined,
  )
  name?: string;

  @MapValue("profile.given_name", { nullable: true })
  given_name?: string;

  @MapValue("profile.family_name", { nullable: true })
  family_name?: string;

  @MapValue("profile.picture", { nullable: true })
  picture?: string;

  @MapValue("profile.website", { nullable: true })
  website?: string;

  @MapValue("profile.zoneinfo", { nullable: true })
  zoneinfo?: string;

  @MapValue("profile.locale", { nullable: true })
  locale?: string;

  @MapValue("updated_at", {
    nullable: true,
    parse(value) {
      return new Date(value).getTime();
    },
  })
  updated_at?: number;

  @MapValue("profile.birthdate", {
    nullable: true,
    parse(value) {
      return new Date(value).toISOString();
    },
  })
  birthdate?: string;

  // additional
  [key: string]: any;
}
