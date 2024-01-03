import { AnyClass } from "@shared/utils";
import { useDecorators } from "@tsed/core";
import { Post, Returns } from "@tsed/schema";
import { SingleResult } from "../models";
import { SingularName } from "./Resource";

export function Create(resource: AnyClass) {
  const name = resource.prototype[SingularName];
  return useDecorators(
    Post("/"),
    Returns(201, SingleResult).Of(resource).Title(`Single${name}`),
  );
}
