import { Path, PathValue } from "@repo/utils";

interface MapFromProp<S, D> {
  sourceValuePath: Path<S>;
  targetValuePath: Path<D>;
  getPropValue: <T = unknown>(value: PathValue<S, Path<S>>) => T;
}

interface MapCustom<S, D> {
  targetValuePath: Path<D>;
  getSourceValue: <T = unknown>(value: S) => T;
}

export type PropMapConfig<S, D> = MapFromProp<S, D> | MapCustom<S, D>;

type ClassMapConfig<S, D> = Map<string, Set<PropMapConfig<S, D>>>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type MapConfig = Map<string, ClassMapConfig<any, any>>;

export const MAP_FROM_CONFIG = Symbol.for("__MAP_FROM_CONFIG__");

export const mapConfig: MapConfig = new Map();

export const isCustomMap = <S, D>(
  config: PropMapConfig<S, D>,
): config is MapCustom<S, D> => {
  return "getSourceValue" in config;
};
