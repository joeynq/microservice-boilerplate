import { Embeddable, Property } from "@mikro-orm/core";

@Embeddable()
export class Jwk {
  @Property({ nullable: true })
  kid?: string;

  @Property({ nullable: true })
  x5c?: string[];

  @Property({ nullable: true })
  alg?: string;

  @Property({ nullable: true })
  crv?: string;

  @Property({ nullable: true })
  d?: string;

  @Property({ nullable: true })
  dp?: string;

  @Property({ nullable: true })
  dq?: string;

  @Property({ nullable: true })
  e?: string;

  @Property({ nullable: true })
  ext?: boolean;

  @Property({ nullable: true })
  k?: string;

  @Property({ nullable: true })
  key_ops?: string[];

  @Property({ nullable: true })
  kty?: string;

  @Property({ nullable: true })
  n?: string;

  @Property({ nullable: true })
  p?: string;

  @Property({ nullable: true })
  q?: string;

  @Property({ nullable: true })
  qi?: string;

  @Property({ nullable: true })
  use?: string;

  @Property({ nullable: true })
  x?: string;

  @Property({ nullable: true })
  y?: string;
}
