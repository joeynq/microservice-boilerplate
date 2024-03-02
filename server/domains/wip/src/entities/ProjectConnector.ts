import { Embeddable, Property } from "@mikro-orm/core";

@Embeddable()
export class ProjectConnector {
  @Property()
  provider: string; // OpenProject, Jira, etc.

  @Property()
  apiEndpoint: string; // https://openproject.example.com/api/v3

  @Property()
  taskUrlPattern: string; // https://openproject.example.com/work_packages/{id}
}
