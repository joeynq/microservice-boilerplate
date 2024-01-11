import { ApiRoutes, CustomerGetPaginatedParams } from "../generated";
import { BaseService } from "@ui/api";

export class CustomerService extends BaseService<ApiRoutes> {
  getCustomers(filter: CustomerGetPaginatedParams = {}) {
    return this.api.get("/customers", filter);
  }
  getCustomer(id: string) {
    return this.api.get(`/customers/{customerId}`, { customerId: id });
  }
}
