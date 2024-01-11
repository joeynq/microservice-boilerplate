import { ForwardGroups, Generics, Property } from "@tsed/schema";

export interface ISingleResult<Resource> {
  data: Resource;
}

@Generics("T")
export class SingleResult<T> implements ISingleResult<T> {
  @Property("T")
  @ForwardGroups()
  data: T;

  constructor(data: T) {
    this.data = data;
  }
}
