/* eslint-disable @typescript-eslint/no-explicit-any */
import { AnyClass, Path, ensure, getVal, setVal } from "@repo/utils";
import { MapConfig, isCustomMap, mapConfig } from "./interfaces";
// import { isClass } from "@tsed/core";

export const getMapper = <
  From extends object,
  To extends object,
  Source extends object = From,
>(
  from: AnyClass<From>,
  to: AnyClass<To>,
) => {
  const keyName = `${from.name}->${to.name}`;
  const mapper = mapConfig.get(keyName) as MapConfig<From, To, Source>;
  ensure(
    mapper,
    `Auto-map from ${from.name} to ${to.name} is not initialized.`,
  );
  const { propMap, options } = mapper;
  return {
    map(source: InstanceType<AnyClass<From>>) {
      const dest = new to();

      const usingSource = options?.beforeMap
        ? options?.beforeMap(source)
        : source;

      propMap.forEach((item) => {
        if (isCustomMap(item)) {
          const value = item.getSourceValue(usingSource as never);

          // if (isClass(value)) {
          //   const expectedType = item.targetValuePath as AnyClass<any>;
          //   const valueMapper = getMapper(
          //     value as AnyClass<any>,
          //     expectedType,
          //   );
          //   setVal(dest, item.targetValuePath as Path<To>, valueMapper.map(value));
          //   return;
          // }

          setVal(dest, item.targetValuePath as Path<To>, value as never);
          return;
        }
        const originalValue = getVal(
          usingSource,
          item.sourceValuePath as never,
        );

        if (!originalValue) return;

        const value = item.getPropValue(originalValue) as never;

        // if (isClass(value)) {
        //   // Add target type to the map
        //   const expectedType = item.targetValuePath as AnyClass<any>;
        //   const valueMapper = getMapper(
        //     value as AnyClass<any>,
        //     expectedType,
        //   );
        //   setVal(dest, item.targetValuePath as Path<To>, valueMapper.map(value));
        //   return;
        // }

        setVal(
          dest,
          item.targetValuePath as Path<To>,
          item.getPropValue(value) as never,
        );
      });
      return dest;
    },
    mapArray(source: InstanceType<AnyClass<From>>[]) {
      return source.map((item) => this.map(item));
    },
  };
};
