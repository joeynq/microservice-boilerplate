import { AnyClass } from "@shared/utils/object";
import { IMapper } from "./interfaces";

export abstract class BaseMapper<From extends object, To extends object>
  implements IMapper<From, To>
{
  constructor(
    public from: AnyClass<From>,
    public to: AnyClass<To>,
  ) {}

  abstract map(
    source: InstanceType<AnyClass<From>>,
  ): InstanceType<AnyClass<To>>;

  mapArray(source: InstanceType<AnyClass<From>>[]) {
    return source.map((item) => this.map(item));
  }
}
