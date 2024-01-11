import { AnyClass } from "@shared/utils";
import { useDecorators } from "@tsed/core";
import { Returns, Delete as TsedDelete } from "@tsed/schema";
import { SingularName } from "./Resource";

export function Delete(resource: AnyClass) {
  const name = resource.prototype[SingularName];
  return useDecorators(TsedDelete(`/:${name.toLowerCase()}_id`), Returns(204));
}
