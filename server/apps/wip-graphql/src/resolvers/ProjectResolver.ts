import { ISearchQuery } from "@domain/shared";
import { IMembershipService, IProjectService } from "@domain/wip/interfaces";
import { Project as ProjectEntity } from "@domain/wip/entities";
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
    const queryFilter: NonNullable<ISearchQuery<ProjectEntity>["filter"]> = {};
    if (filter?.memberId) {
      queryFilter.memberships = {
        member: filter.memberId,
      };
    }
    if (filter?.ownerId) {
      queryFilter.memberships = {
        member: filter.ownerId,
        isOwner: true,
      };
    }
    if (filter?.leaderId) {
      queryFilter.memberships = {
        member: filter.leaderId,
        isLead: true,
      };
    }

    const [projects] = await this.projectService.search({
      filter: queryFilter,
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
