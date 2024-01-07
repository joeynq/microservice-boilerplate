import { AnyClass } from "@shared/utils";
import { useDecorators } from "@tsed/core";
import { Post, Returns } from "@tsed/schema";
import { SingleResult } from "../models";

export function Create(resource: AnyClass) {
  return useDecorators(
    Post("/"),
    Returns(201, SingleResult).Of(resource).Groups("details"),
  );
}
