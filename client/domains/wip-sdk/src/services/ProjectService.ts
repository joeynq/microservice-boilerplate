import { BaseGraphQLService, SdkFunctionWrapper } from "@ui/api";
import { GraphQLClient } from "graphql-request";
import { ProjectCreate, Sdk, getSdk } from "../generated/api.js";

export class ProjectService extends BaseGraphQLService<Sdk> {
  constructor(client: GraphQLClient, withWrapper?: SdkFunctionWrapper) {
    super(client, getSdk, withWrapper);
  }

  async getMemberProjects(memberId: string) {
    const response = await this.sdk.getMemberProjects({ filter: { memberId } });
    return response.projects;
  }

  async createProject(project: ProjectCreate) {
    const response = await this.sdk.createProject({ input: project });
    return response.createProject;
  }
}
