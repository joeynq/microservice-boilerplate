import { BaseGraphQLService, SdkFunctionWrapper } from "@ui/api";
import { type GraphQLClient } from "graphql-request";
import { getSdk, type Sdk } from "../generated/api.js";

export class MemberService extends BaseGraphQLService<Sdk> {
  constructor(client: GraphQLClient, withWrapper?: SdkFunctionWrapper) {
    super(client, getSdk, withWrapper);
  }

  async getMember(id: string) {
    const response = await this.sdk.getMember({ id });
    return response.member;
  }
}
