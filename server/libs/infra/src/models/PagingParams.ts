import {
  AdditionalProperties,
  CollectionOf,
  Default,
  Description,
  Enum,
  Integer,
  Min,
  Optional,
  enums,
} from "@tsed/schema";

export enum SortDirection {
  Ascending = "asc",
  Descending = "desc",
}
enums(SortDirection).label("SortDirection");

export class Paging {
  @Integer()
  @Min(0)
  @Default(0)
  @Description("Page number.")
  page: number = 0;

  @Integer()
  @Min(1)
  @Default(20)
  @Description("Number of objects per page.")
  size: number = 20;

  @Optional()
  @CollectionOf(String)
  @Enum(SortDirection)
  @AdditionalProperties({ type: String, enums: SortDirection })
  sort?: Map<string, SortDirection>;

  constructor(options: Partial<Paging>) {
    options.page && (this.page = options.page);
    options.size && (this.size = options.size);
    options.sort && (this.sort = options.sort);
  }

  get offset() {
    return this.page ? this.page * this.limit : 0;
  }

  get limit() {
    return this.size;
  }
}
