/* eslint-disable @typescript-eslint/no-explicit-any */
import { AnyClass, Path, PathValue, getVal, setVal } from "@repo/utils";
import { MAP_FROM_CONFIG, PropMapConfig, mapConfig } from "./const";

export function AutoMap<From extends object, Source extends object = From>(
  from: AnyClass<From>,
  options?: {
    beforeMap?: (source: From) => Source;
  },
) {
  return {
    MapFromProp: <K extends Path<Source>>(
      property?: K,
      parse?: (value: PathValue<Source, K>) => unknown,
    ): PropertyDecorator => {
      return (target, propertyKey) => {
        if (!target.constructor.prototype[MAP_FROM_CONFIG]) {
          target.constructor.prototype[MAP_FROM_CONFIG] = new Set();
        }
        (target.constructor.prototype[MAP_FROM_CONFIG] as Set<unknown>).add({
          targetValuePath: propertyKey.toString(),
          sourceValuePath: property?.toString() ?? propertyKey.toString(),
          convert: parse || ((value: unknown) => value),
        });
      };
    },
    MapFrom(): ClassDecorator {
      return (target) => {
        if (!mapConfig.has(from.name)) {
          mapConfig.set(from.name, new Map());
        }
        if (!mapConfig.get(from.name)!.has(target.name)) {
          mapConfig.get(from.name)!.set(target.name, new Set());
        }

        for (const item of target.prototype[MAP_FROM_CONFIG] as Set<
          PropMapConfig<never, never>
        >) {
          mapConfig
            .get(from.name)
            ?.get(target.name)
            ?.add(item as never);
        }

        return target;
      };
    },
    createMapper<To extends object>(destClass: AnyClass<To>) {
      return {
        map(source: InstanceType<AnyClass<From>>) {
          const propSet = mapConfig.get(from.name)?.get(destClass.name);
          if (!propSet) {
            throw new Error(
              `Auto-map from ${from.name} to ${destClass.name} is not initialized.`,
            );
          }

          const dest = new destClass();

          const usingSource = options?.beforeMap
            ? options.beforeMap(source)
            : source;

          propSet.forEach((item) => {
            const value = getVal(usingSource, item.sourceValuePath as any);
            setVal(
              dest,
              item.targetValuePath as Path<To>,
              item.convert(value) as never,
            );
          });
          return dest;
        },
      };
    },
  };
}
