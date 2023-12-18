import { Adapter, InjectAdapter } from "@tsed/adapters";
import { Injectable } from "@tsed/di";
import { Client } from "../dto";

@Injectable()
export class ClientService {
  @InjectAdapter("clients", Client, {})
  adapter: Adapter<Client>;

  async findClients() {
    return this.adapter.findAll();
  }
}
