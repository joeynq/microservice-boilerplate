import { Path } from "@repo/utils";

export interface PropMapConfig<S, D> {
  sourceValuePath: Path<S>;
  targetValuePath: Path<D>;
  convert: (value: unknown) => unknown;
}

type ClassMapConfig<S, D> = Map<string, Set<PropMapConfig<S, D>>>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type MapConfig = Map<string, ClassMapConfig<any, any>>;

export const MAP_FROM_CONFIG = Symbol.for("__MAP_FROM_CONFIG__");

export const mapConfig: MapConfig = new Map();
