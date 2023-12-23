import { AnyClass, Path, PathValue } from "@repo/utils";
import {
  MAP_FROM_CONFIG,
  MapOptions,
  PropMapConfig,
  mapConfig,
} from "./interfaces";

export function AutoMap<From extends object, Source extends object = From>(
  from: AnyClass<From>,
  options?: MapOptions<From, Source>,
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

      const targetType = Reflect.getMetadata(
        "design:type",
        target,
        propertyKey,
      );

      (
        target.constructor.prototype[MAP_FROM_CONFIG] as Set<
          PropMapConfig<any, any>
        >
      ).add(
        typeof property === "function"
          ? {
              targetValuePath: propertyKey.toString(),
              getSourceValue: (value) => property(value),
              targetType,
            }
          : {
              targetValuePath: propertyKey.toString(),
              sourceValuePath: property?.toString() ?? propertyKey.toString(),
              getPropValue: (value) => parse?.(value) ?? value,
              targetType,
            },
      );
    };
  }

  function MapTarget(): ClassDecorator {
    return (target) => {
      const keyName = `${from.name}->${target.name}`;
      if (!mapConfig.has(keyName)) {
        mapConfig.set(keyName, {
          options: options as any,
          propMap: new Set(),
        });
      }

      for (const item of target.prototype[MAP_FROM_CONFIG] as Set<
        PropMapConfig<never, never>
      >) {
        mapConfig.get(keyName)?.propMap.add(item as never);
      }

      return target;
    };
  }

  return { MapValue, MapTarget };
}
