import {
  AnyClass,
  ensure,
  getVal,
  isClass,
  isNil,
  setVal,
} from "@shared/utils";
import { BaseMapper } from "./BaseMapper";
import { isCustomMap, isMapperMap, mapConfig } from "./const";
import { IAutoMapper, MapConfig, PropMapConfig } from "./interfaces";
import { $log } from "@tsed/common";

export class AutoMapper<
    From extends object,
    To extends object,
    Source extends object = From,
  >
  extends BaseMapper<From, To>
  implements IAutoMapper<From, To, Source>
{
  protected config: MapConfig<From, To, Source> | undefined;

  beforeMap = ((source: InstanceType<AnyClass<From>>) =>
    source as unknown as Source).bind(this);

  ensure() {
    const fromName = this.from.name;
    const toName = this.to.name;
    const keyName = `${fromName}->${toName}`;
    const mapper = mapConfig.get(keyName) as MapConfig<From, To, Source>;

    this.config = mapper;

    ensure(
      mapper,
      `Auto-map from ${fromName} to ${toName} is not initialized.`,
    );

    if (mapper.options?.beforeMap) {
      this.beforeMap = mapper.options.beforeMap.bind(this);
    }

    $log.info(`Auto-map from ${fromName} to ${toName} is initialized.`);

    return this;
  }

  map(source: InstanceType<AnyClass<From>>) {
    const dest = isClass(this.to) ? new this.to() : this.to;

    const usingSource = this.beforeMap(source);

    this.config?.propMap.forEach((item: PropMapConfig<From, To, Source>) => {
      setVal(dest, item.targetValuePath, this.getValue(item, usingSource));
    });
    return dest;
  }

  protected getValue(
    item: PropMapConfig<From, To, Source>,
    source: Source,
  ): any {
    if (isCustomMap(item)) {
      return item.getSourceValue(source as any) as any;
    }

    const original = getVal(source, item.sourceValuePath) as any;
    if (isNil(original) && item.nullable) {
      return;
    } else {
      ensure(original, `Value of ${item.sourceValuePath} is undefined.`);
    }

    if (item.isArray && !Array.isArray(original)) {
      return;
    }

    if (isMapperMap(item)) {
      return Array.isArray(original)
        ? item.mapper.mapArray(original)
        : item.mapper.map(original);
    }

    console.log(item);
    return item.isArray
      ? original.map((single: any) => item.getPropValue(single))
      : item.getPropValue(original);
  }
}
