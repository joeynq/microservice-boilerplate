import { AnyClass, ensure, getVal, isClass, isNil, setVal } from "@repo/utils";
import {
  MapConfig,
  Mapper,
  PropMapConfig,
  isCustomMap,
  isMapperMap,
  mapConfig,
} from "./interfaces";

export function getMapper<
  From extends object,
  To extends object,
  Source extends object = From,
>(
  from: AnyClass<From> | InstanceType<AnyClass<From>>,
  to: AnyClass<To> | InstanceType<AnyClass<To>>,
): Mapper<From, To, Source>;

export function getMapper<
  From extends object,
  To extends object,
  Source extends object = From,
>(
  from: AnyClass<From> | InstanceType<AnyClass<From>>,
  to: AnyClass<To> | InstanceType<AnyClass<To>>,
  ensureMapper: false,
): Mapper<From, To, Source> | undefined;

export function getMapper<
  From extends object,
  To extends object,
  Source extends object = From,
>(
  from: AnyClass<From> | InstanceType<AnyClass<From>>,
  to: AnyClass<To> | InstanceType<AnyClass<To>>,
  ensureMapper: boolean = true,
) {
  const fromName = isClass(from) ? from.name : from.constructor.name;
  const toName = isClass(to) ? to.name : to.constructor.name;
  const keyName = `${fromName}->${toName}`;
  const mapper = mapConfig.get(keyName) as MapConfig<From, To, Source>;

  if (ensureMapper) {
    ensure(
      mapper,
      `Auto-map from ${fromName} to ${toName} is not initialized.`,
    );
  } else if (!mapper) {
    return;
  }
  const { propMap, options } = mapper;

  return {
    map(source: InstanceType<AnyClass<From>>) {
      const dest = isClass(to) ? new to() : to;

      const usingSource = options?.beforeMap
        ? options?.beforeMap(source)
        : source;

      const getValue = (item: PropMapConfig<From, To, Source>): any => {
        if (isCustomMap(item)) {
          return item.getSourceValue(usingSource as any) as any;
        }

        const original = getVal(usingSource, item.sourceValuePath) as any;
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

        return Array.isArray(original)
          ? original.map((single) => item.getPropValue(single))
          : item.getPropValue(original);
      };

      propMap.forEach((item: PropMapConfig<From, To, Source>) => {
        setVal(dest, item.targetValuePath, getValue(item));
      });
      return dest;
    },
    mapArray(source: InstanceType<AnyClass<From>>[]) {
      return source.map((item) => this.map(item));
    },
  };
}
