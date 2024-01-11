import { Customer } from "@domain/oidc/entities";
import { ICustomerService } from "@domain/oidc/interfaces";
import { QueryOrderMap } from "@mikro-orm/core";
import {
  Create,
  Delete,
  InjectService,
  Read,
  RestController,
  Result,
  UpdateAttribute,
  ensureFound,
  type IPaginationResult,
  type ISingleResult,
  type ResourceAttrUpdate,
  type ResourceCRUD,
} from "@module/infra";
import { BodyParams, PathParams, QueryParams } from "@tsed/platform-params";
import { CustomerDTO } from "../dto/models";
import { CreateCustomerPayload, SearchCustomerPayload } from "../dto/payloads";
import { customerToDto } from "../mapper";

@RestController(CustomerDTO)
export class CustomerController
  implements
    ResourceCRUD<CustomerDTO, "Read" | "Create" | "Delete">,
    ResourceAttrUpdate<CustomerDTO, "status">
{
  @InjectService("ICustomerService")
  service: ICustomerService;

  @Read(CustomerDTO)
  async getOne(
    @PathParams("customer_id") id: string,
  ): Promise<ISingleResult<CustomerDTO>> {
    const entity = await ensureFound(
      this.service.getById(id),
      `Customer ${id} not found`,
    );

    await entity.clients.init();

    return Result.single(customerToDto.map(entity));
  }

  @Read([CustomerDTO])
  async getPaginated(
    @QueryParams() payload: SearchCustomerPayload,
  ): Promise<IPaginationResult<CustomerDTO>> {
    const [entities, total] = await this.service.search({
      paging: {
        limit: payload.limit,
        cursor: payload.offset,
      },
      sort: payload.sort as QueryOrderMap<Customer>,
    });

    return Result.multiple(customerToDto.mapArray(entities), total, {
      page: 1,
      limit: 10,
    });
  }

  @Create(CustomerDTO)
  async create(
    @BodyParams() payload: CreateCustomerPayload,
  ): Promise<ISingleResult<CustomerDTO>> {
    const entity = await this.service.create(payload.name);

    return Result.single(customerToDto.map(entity));
  }

  @UpdateAttribute(CustomerDTO, "status")
  updateStatus(): Promise<ISingleResult<CustomerDTO>> {
    throw new Error("Method not implemented.");
  }

  @Delete(CustomerDTO)
  delete(): Promise<void> {
    throw new Error("Method not implemented.");
  }
}
