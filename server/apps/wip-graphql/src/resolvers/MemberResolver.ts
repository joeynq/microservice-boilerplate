import { IMemberService } from "@domain/wip/interfaces";
import { InjectService, ensureFound } from "@module/infra";
import { ResolverController } from "@tsed/typegraphql";
import { Arg, Authorized, ID, Query } from "type-graphql";
import { Member } from "../typedefs";
import { memberMapper } from "../mapper/member";

@ResolverController(Member)
export class MemberResolver {
  @InjectService(IMemberService) private memberService: IMemberService;

  @Query(() => Member)
  @Authorized()
  async member(@Arg("id", () => ID) id: string): Promise<Member> {
    const member = await ensureFound(
      this.memberService.getById(id),
      "Member not found",
    );
    console.log(memberMapper.map(member));
    return memberMapper.map(member);
  }
}
