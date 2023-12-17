import { Adapter, InjectAdapter } from "@tsed/adapters";
import { Injectable } from "@tsed/di";
import { Client } from "../dto";

@Injectable()
export class ClientService {
  @InjectAdapter("clients", Client)
  adapter: Adapter<Client>;

  async findClients() {
    const clients = await this.adapter.findAll();
    return clients.map((client) => {
      return client.data;
    });
  }
}
