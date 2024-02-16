import { IClientService } from "@domain/oidc/interfaces";
import { InjectService } from "@module/infra";
import { OidcResourceMethods } from "@module/oidc";
import { ensure } from "@shared/utils";
import { Injectable } from "@tsed/di";
import { resourceToDto } from "../mapper/resource";

@Injectable({ provide: OidcResourceMethods })
export class OidcResourceService implements OidcResourceMethods {
  @InjectService(IClientService)
  protected resourceService: IClientService;

  async getResourceServerInfo(resourceIndicator: string, clientId: string) {
    const resource =
      await this.resourceService.getByIdentifier(resourceIndicator);

    ensure(resource, `Resource "${resourceIndicator}" not found`);

    const dto = resourceToDto.map(resource);
    dto.audience = clientId;

    return dto;
  }
}
