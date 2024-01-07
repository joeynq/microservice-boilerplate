import { AnyClass } from "@shared/utils";
import { useDecorators } from "@tsed/core";
import { Get, Returns } from "@tsed/schema";
import { PaginationResult, SingleResult } from "../models";
import { SingularName } from "./Resource";

export function Read(resource: AnyClass | [AnyClass]) {
  const isSingle = !Array.isArray(resource);
  const ResourceClass = isSingle ? resource : resource[0];

  const name = ResourceClass.prototype[SingularName];

  return useDecorators(
    Get(isSingle ? `/:${name.toLowerCase()}_id` : `/`),
    isSingle
      ? Returns(200, SingleResult)
          .Groups("details")
          .Of(ResourceClass)
          .Title(`Single${name}`)
      : Returns(200, PaginationResult)
          .Groups("summary")
          .Of(ResourceClass)
          .Title(`List${name}`),
  );
}
