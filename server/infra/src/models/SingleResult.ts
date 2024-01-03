import { GenericOf, Generics } from "@tsed/schema";

export interface ISingleResult<Resource> {
  data: Resource;
}

@Generics("T")
export class SingleResult<T> implements ISingleResult<T> {
  @GenericOf("T")
  data: T;

  constructor(data: T) {
    this.data = data;
  }
}
