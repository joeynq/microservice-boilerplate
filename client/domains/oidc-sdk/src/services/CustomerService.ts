import { BaseService, Params } from "@ui/api";
import { ApiRoutes } from "../generated";

export class CustomerService extends BaseService<ApiRoutes> {
  getCustomers(filter: Params<ApiRoutes, "/customers", "get"> = {}) {
    return this.api.get("/customers", filter);
  }
  getCustomer(id: string) {
    return this.api.get(`/customers/{customerId}`, { customerId: id });
  }
}
