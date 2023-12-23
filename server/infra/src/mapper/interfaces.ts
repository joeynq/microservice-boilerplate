/* eslint-disable @typescript-eslint/no-explicit-any */
import { AnyClass, Path, PathValue, Primitive } from "@repo/utils/object";

interface MapFromProp<From, To, Source = From> {
  sourceValuePath: Path<Source>;
  targetValuePath: Path<To>;
  getPropValue: <T = unknown>(value: PathValue<Source, Path<Source>>) => T;
  targetType?: AnyClass<any> | Primitive;
}

interface MapCustom<From, To, Source = From> {
  targetValuePath: Path<To>;
  getSourceValue: <T = unknown>(value: Source) => T;
}

type Casing = "camel" | "snake" | "pascal" | "kebab";

export type MapOptions<From, Source> = {
  beforeMap?: (source: From) => Source;
  casing?: { from: Casing; to: Casing };
};

export type PropMapConfig<F, T, S = F> =
  | MapFromProp<F, T, S>
  | MapCustom<F, T, S>;

export type MapConfig<From, To, Source = From> = {
  options?: MapOptions<From, Source>;
  propMap: Set<PropMapConfig<From, To, Source>>;
};

export const MAP_FROM_CONFIG = Symbol.for("__MAP_FROM_CONFIG__");

export const mapConfig: Map<string, MapConfig<unknown, unknown>> = new Map();

export const isCustomMap = <F, T, S = F>(
  config: PropMapConfig<F, T, S>,
): config is MapCustom<F, T, S> => {
  return "getSourceValue" in config;
};
