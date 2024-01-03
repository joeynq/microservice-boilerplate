import { AnyClass } from "@shared/utils";
import { useDecorators } from "@tsed/core";
import { Get, Returns } from "@tsed/schema";
import { PluralName, SingularName } from "./Resource";
import { PaginationResult, SingleResult } from "../models";

export function Read(resource: AnyClass | [AnyClass]) {
  const isSingle = !Array.isArray(resource);
  const ResourceClass = isSingle ? resource : resource[0];

  const name = isSingle
    ? ResourceClass.prototype[SingularName]
    : ResourceClass.prototype[PluralName];
  return useDecorators(
    Get(isSingle ? `/:${name.toLowerCase()}_id` : `/`),
    isSingle
      ? Returns(200, SingleResult).Of(ResourceClass).Title(`Single${name}`)
      : Returns(200, PaginationResult)
          .Of(ResourceClass)
          .Title(`Paginated${name}`),
  );
}
