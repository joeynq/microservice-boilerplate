import { BaseService, Params } from "@ui/api";
import { AdminRoutes } from "../generated";

export class CustomerService extends BaseService<AdminRoutes> {
  getCustomers(filter: Params<AdminRoutes, "/customers", "get"> = {}) {
    return this.api.get("/customers", filter);
  }
  getCustomer(id: string) {
    return this.api.get(`/customers/{customerId}`, { customerId: id });
  }
}
