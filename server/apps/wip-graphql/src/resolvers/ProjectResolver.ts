import { IMembershipService, IProjectService } from "@domain/wip/interfaces";
import { InjectService } from "@module/infra";
import { ResolverController } from "@tsed/typegraphql";
import { FieldResolver, Query, Root } from "type-graphql";
import { projectMapper, projectMemberMapper } from "../mapper/project";
import { Project, ProjectMember } from "../typedefs/object-types";

@ResolverController(Project)
export class ProjectResolver {
  @InjectService(IProjectService)
  private projectService: IProjectService;

  @InjectService(IMembershipService)
  private membershipService: IMembershipService;

  @Query(() => [Project])
  async projects(): Promise<Project[]> {
    const [projects] = await this.projectService.search();
    return projectMapper.mapArray(projects);
  }

  @FieldResolver(() => [ProjectMember])
  async members(@Root() project: Project): Promise<ProjectMember[]> {
    const members = await this.membershipService.getByProject(project.id);
    return projectMemberMapper.mapArray(members);
  }
}
