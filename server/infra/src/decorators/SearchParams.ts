import { Property } from "@tsed/schema";

export class SearchParams<T> {
  @Property("T")
  filter: T;

  @Property()
  paging: number;

  @Property()
  sort: string;
}
