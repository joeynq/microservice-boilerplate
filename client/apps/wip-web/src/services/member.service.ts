import { MemberService } from "@sdk/wip";
import { GraphQLClient } from "graphql-request";

const client = new GraphQLClient("http://localhost:8080/graphql");

export const memberService = new MemberService(client);
