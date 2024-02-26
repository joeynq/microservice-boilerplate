import { AutoMapper } from "@module/infra";
import { Member as MemberEntity } from "@domain/wip/entities";
import { Member } from "../typedefs/object-types";

export const memberMapper = new AutoMapper(MemberEntity, Member).ensure();
