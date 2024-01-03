import { Generics, Integer, Min, Property } from "@tsed/schema";
import { IManyResult, ManyResult } from "./ManyResult";

export interface IPaginationResult<Resource> extends IManyResult<Resource> {
  paging: {
    page: number;
    limit: number;
  };
}

class PagingParams {
  @Integer()
  @Min(1)
  page: number;

  @Integer()
  @Min(1)
  limit: number;

  constructor(page: number, limit: number) {
    this.page = page;
    this.limit = limit;
  }
}

@Generics("T")
export class PaginationResult<T>
  extends ManyResult<T>
  implements IPaginationResult<T>
{
  @Property()
  paging: PagingParams;

  constructor(data: T[], total: number, page: number, limit: number) {
    super(data, total);
    this.paging = new PagingParams(page, limit);
  }
}
