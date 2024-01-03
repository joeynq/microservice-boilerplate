import { CollectionOf, Generics, Integer, Min } from "@tsed/schema";

export interface IManyResult<Resource> {
  data: Resource[];
  total: number;
}

@Generics("T")
export class ManyResult<T> implements IManyResult<T> {
  @CollectionOf("T")
  data: T[];

  @Integer()
  @Min(0)
  total: number;

  constructor(data: T[], total: number) {
    this.data = data;
    this.total = total;
  }
}
