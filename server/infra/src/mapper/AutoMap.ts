/* eslint-disable @typescript-eslint/no-explicit-any */
import { AnyClass, Path, PathValue, getVal, setVal } from "@repo/utils";
import {
  MAP_FROM_CONFIG,
  PropMapConfig,
  isCustomMap,
  mapConfig,
} from "./const";

export function AutoMap<From extends object, Source extends object = From>(
  from: AnyClass<From>,
  options?: {
    beforeMap?: (source: From) => Source;
  },
) {
  function MapValue<K extends Path<Source>>(
    property?: K,
    parse?: (value: PathValue<Source, K>) => unknown,
  ): PropertyDecorator;
  function MapValue(getValue: (source: Source) => any): PropertyDecorator;
  function MapValue<K extends Path<Source>>(
    property?: K | (<T>(source: Source) => T),
    parse?: (value: PathValue<Source, K>) => unknown,
  ): PropertyDecorator {
    return (target, propertyKey) => {
      if (!target.constructor.prototype[MAP_FROM_CONFIG]) {
        target.constructor.prototype[MAP_FROM_CONFIG] = new Set();
      }
      (
        target.constructor.prototype[MAP_FROM_CONFIG] as Set<
          PropMapConfig<any, any>
        >
      ).add(
        typeof property === "function"
          ? {
              targetValuePath: propertyKey.toString(),
              getSourceValue: (value) => property(value),
            }
          : {
              targetValuePath: propertyKey.toString(),
              sourceValuePath: property?.toString() ?? propertyKey.toString(),
              getPropValue: (value) => parse?.(value) ?? value,
            },
      );
    };
  }

  return {
    MapValue,
    MapTarget(): ClassDecorator {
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
            if (isCustomMap(item)) {
              const value = item.getSourceValue(usingSource);
              setVal(dest, item.targetValuePath as Path<To>, value as never);
              return;
            }
            const value = getVal(
              usingSource,
              item.sourceValuePath as Path<Source>,
            );
            setVal(
              dest,
              item.targetValuePath as Path<To>,
              item.getPropValue(value) as never,
            );
          });
          return dest;
        },
      };
    },
  };
}
