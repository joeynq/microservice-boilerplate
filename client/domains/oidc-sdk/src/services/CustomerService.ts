import { ApiRoutes } from "../generated";
import { BaseService } from "@ui/api";

export class CustomerService extends BaseService<ApiRoutes> {
  getCustomers() {
    return this.api.get("/customers", {});
  }
  getCustomer(id: string) {
    return this.api.get(`/customers/{customerId}`, { customerId: id });
  }
}
