import { IResourceService } from "@domain/oidc/interfaces";
import { InjectService } from "@module/infra";
import { OidcResourceMethods } from "@module/oidc";
import { ensure } from "@shared/utils";
import { Injectable } from "@tsed/di";
import { resourceToDto } from "../mapper/resource";

@Injectable({ provide: OidcResourceMethods })
export class OidcResourceService implements OidcResourceMethods {
  @InjectService("IResourceService")
  protected resourceService: IResourceService;

  async getResourceServerInfo(resourceIndicator: string, clientId: string) {
    const resource = await this.resourceService.getById(resourceIndicator);

    ensure(resource, `Resource "${resourceIndicator}" not found`);

    const dto = resourceToDto.map(resource);
    dto.audience = clientId;

    console.log("getResourceServerInfo", dto);

    return dto;
  }
}
