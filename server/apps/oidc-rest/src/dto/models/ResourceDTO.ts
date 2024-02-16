import { Client as ResourceEntity } from "@domain/oidc/entities";
import { wrap } from "@mikro-orm/core";
import { AutoMap, Resource } from "@module/infra";
import { ResourceServer } from "@module/oidc";
import { Default, Enum, Optional, Property, Url } from "@tsed/schema";

const { MapValue, MapTarget } = AutoMap(ResourceEntity, {
  beforeMap: (source) => wrap(source).toJSON(),
});

@Resource("Resource")
@MapTarget()
export class ResourceDTO implements ResourceServer {
  @Property()
  @Url()
  @MapValue("identifier")
  identifier: string;

  @MapValue("scopes", {
    parse(value) {
      return value?.join(" ");
    },
  })
  @Property()
  scope: string;

  @Property()
  @Default("jwt")
  @Enum("jwt", "opaque")
  @MapValue("data.accessTokenFormat", { nullable: true })
  accessTokenFormat: "opaque" | "jwt" = "jwt";

  @Optional()
  @MapValue("data.targetAudiences", {
    nullable: true,
    parse(value) {
      return value?.join(" ");
    },
  })
  audience?: string;

  @Optional()
  @MapValue("data.jwt", { nullable: true })
  jwt = {
    sign: {
      alg: "ES256",
    } as const,
  };
}
