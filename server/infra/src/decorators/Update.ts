import { AnyClass } from "@shared/utils";
import { useDecorators } from "@tsed/core";
import { Put, Returns } from "@tsed/schema";
import { SingleResult } from "../models";
import { SingularName } from "./Resource";

export function Update(resource: AnyClass) {
  const name = resource.prototype[SingularName];
  return useDecorators(
    Put(`/:${name.toLowerCase()}_id`),
    Returns(200, SingleResult).Of(resource).Title(`Single${name}`),
  );
}
