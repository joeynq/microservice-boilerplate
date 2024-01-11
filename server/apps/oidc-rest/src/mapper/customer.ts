import { Customer } from "@domain/oidc/entities";
import { AutoMapper } from "@module/infra";
import { CustomerDTO } from "../dto/models";

export const customerToDto = new AutoMapper(Customer, CustomerDTO).ensure();
