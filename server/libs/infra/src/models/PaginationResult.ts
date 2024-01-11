import { Generics, Integer, Min } from "@tsed/schema";
import { IManyResult, ManyResult } from "./ManyResult";

export interface IPaginationResult<Resource> extends IManyResult<Resource> {
  page: number;
  limit: number;
}

@Generics("T")
export class PaginationResult<T>
  extends ManyResult<T>
  implements IPaginationResult<T>
{
  @Integer()
  @Min(1)
  page: number;

  @Integer()
  @Min(1)
  limit: number;

  constructor(data: T[], total: number, page: number, limit: number) {
    super(data, total);
    this.page = page;
    this.limit = limit;
  }
}
