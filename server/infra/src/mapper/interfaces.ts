import { AnyClass, Path, PathValue, Primitive } from "@repo/utils/object";

export interface TargetPropConfig<To> {
  targetValuePath: Path<To>;
  targetType: AnyClass<any> | Primitive;
  isArray?: boolean;
  nullable?: boolean;
}

export interface MapFromProp<From, To, Source = From>
  extends TargetPropConfig<To> {
  sourceValuePath: Path<Source>;
  getPropValue: <T = unknown>(value: PathValue<Source, Path<Source>>) => T;
}

export interface MapCustom<From, To, Source = From>
  extends TargetPropConfig<To> {
  getSourceValue: <T = unknown>(value: Source) => T;
}

export interface Mapper<From, To, Source = From> {
  map(source: Source): To;
  mapArray(source: Source[]): To[];
}

export interface MapFromMapper<From, To, Source = From>
  extends TargetPropConfig<To> {
  sourceValuePath: Path<Source>;
  mapper: Mapper<From, To, Source>;
}

type Casing = "camel" | "snake" | "pascal" | "kebab";

export type MapOptions<From, Source> = {
  beforeMap?: (source: From) => Source;
  casing?: { from: Casing; to: Casing };
};

export type PropMapConfig<F, T, S = F> =
  | MapFromProp<F, T, S>
  | MapCustom<F, T, S>
  | MapFromMapper<F, T, S>;

export type MapConfig<From, To, Source = From> = {
  options?: MapOptions<From, Source>;
  propMap: Set<PropMapConfig<From, To, Source>>;
};

export const MAP_FROM_CONFIG = Symbol.for("__MAP_FROM_CONFIG__");

export const mapConfig: Map<string, MapConfig<unknown, unknown>> = new Map();

export const isMapperMap = <F, T, S = F>(
  config: PropMapConfig<F, T, S>,
): config is MapFromMapper<F, T, S> => {
  return "mapper" in config && config.targetType !== undefined;
};

export const isCustomMap = <F, T, S = F>(
  config: PropMapConfig<F, T, S>,
): config is MapCustom<F, T, S> => {
  return "getSourceValue" in config;
};
