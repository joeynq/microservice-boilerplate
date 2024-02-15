import { IProjectService } from "@domain/wip/interfaces";
import { InjectService } from "@module/infra";
import { ResolverController } from "@tsed/typegraphql";
import { Query } from "type-graphql";
import { Project } from "../typedefs/object-types";
import { projectMapper } from "../mapper/project";

@ResolverController(Project)
export class ProjectResolver {
  @InjectService(IProjectService) private projectService: IProjectService;

  @Query(() => [Project])
  async projects(): Promise<Project[]> {
    const [projects] = await this.projectService.search();

    return projectMapper.mapArray(projects);
  }
}
