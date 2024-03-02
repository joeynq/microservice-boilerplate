import { ISearchQuery } from "@domain/shared";
import { IMembershipService, IProjectService } from "@domain/wip/interfaces";
import { InjectService } from "@module/infra";
import { ResolverController } from "@tsed/typegraphql";
import {
  Arg,
  Authorized,
  Ctx,
  FieldResolver,
  Mutation,
  Query,
  Root,
} from "type-graphql";
import { projectMapper, projectMemberMapper } from "../mapper/project";
import {
  ProjectCreate,
  ProjectFilter,
  ProjectPaging,
} from "../typedefs/input-types";
import { Project, ProjectMember } from "../typedefs/object-types";

@ResolverController(Project)
export class ProjectResolver {
  @InjectService(IProjectService)
  private projectService: IProjectService;

  @InjectService(IMembershipService)
  private membershipService: IMembershipService;

  @Query(() => [Project])
  async projects(
    @Arg("filter", () => ProjectFilter, { nullable: true })
    filter?: ProjectFilter,
    @Arg("paging", () => ProjectPaging, { nullable: true })
    paging?: ProjectPaging,
  ): Promise<Project[]> {
    const queryFilter: NonNullable<ISearchQuery<Project>["filter"]> = {};
    if (filter?.memberId) {
      queryFilter.members = {
        id: filter.memberId,
      };
    }

    const [projects] = await this.projectService.search({
      filter: {
        memberships: {
          member: filter?.memberId || filter?.ownerId || filter?.leaderId,
          isOwner: filter?.ownerId ? true : undefined,
          isLead: filter?.leaderId ? true : undefined,
        },
      },
      paging: {
        cursor: paging?.offset,
        limit: paging?.limit,
      },
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      sort: paging?.sort,
    });
    return projectMapper.mapArray(projects);
  }

  @FieldResolver(() => [ProjectMember])
  async members(@Root() project: Project): Promise<ProjectMember[]> {
    const members = await this.membershipService.getByProject(project.id);
    return projectMemberMapper.mapArray(members);
  }

  @Mutation(() => Project)
  @Authorized()
  async createProject(
    @Arg("payload", () => ProjectCreate) data: ProjectCreate,
    @Ctx("userId") userId: string,
  ): Promise<Project> {
    return projectMapper.map(
      await this.projectService.createProject({
        ...data,
        ownerId: userId,
      }),
    );
  }
}
