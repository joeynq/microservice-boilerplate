import { Paging } from "@module/infra";
import { Optional } from "@tsed/schema";

export class SearchCustomerPayload extends Paging {
  @Optional()
  keyword?: string;
}
