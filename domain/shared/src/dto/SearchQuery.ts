import { FilterQuery, QueryOrderMap } from "@mikro-orm/core";

export interface ISearchQuery<Entity> {
  filter?: FilterQuery<Entity>;
  paging?: { cursor?: number; limit?: number };
  sort?: QueryOrderMap<Entity>;
}
