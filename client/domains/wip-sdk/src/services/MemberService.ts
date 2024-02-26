import { BaseGraphQLService } from "@ui/api";
import { type GraphQLClient } from "graphql-request";
import { getSdk, type Sdk } from "../generated/api.js";

export class MemberService extends BaseGraphQLService<Sdk> {
  constructor(client: GraphQLClient) {
    super(client, getSdk);
  }

  async getMember(id: string) {
    const response = await this.sdk.GetMember({ id });
    return response.member;
  }
}
