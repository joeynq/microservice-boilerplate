import { ICustomerService } from "@domain/oidc/interfaces";
import {
  Create,
  Delete,
  IPaginationResult,
  ISingleResult,
  InjectService,
  PaginationResult,
  Read,
  ResourceCRUD,
  RestController,
  Update,
} from "@module/infra";
import { CustomerDTO } from "../dto/models";
import { customerToDto } from "../mapper";

@RestController(CustomerDTO)
export class CustomerController
  implements ResourceCRUD<CustomerDTO, "Read" | "Create" | "Update" | "Delete">
{
  @InjectService("ICustomerService")
  service: ICustomerService;

  @Read(CustomerDTO)
  getOne(): Promise<ISingleResult<CustomerDTO>> {
    throw new Error("Method not implemented.");
  }

  @Read([CustomerDTO])
  async getPaginated(): Promise<IPaginationResult<CustomerDTO>> {
    const [entities, total] = await this.service.search();

    return new PaginationResult(customerToDto.mapArray(entities), total, 1, 10);
  }

  @Create(CustomerDTO)
  create(): Promise<ISingleResult<CustomerDTO>> {
    throw new Error("Method not implemented.");
  }

  @Update(CustomerDTO)
  update(): Promise<ISingleResult<CustomerDTO>> {
    throw new Error("Method not implemented.");
  }

  @Delete(CustomerDTO)
  delete(): Promise<void> {
    throw new Error("Method not implemented.");
  }
}
