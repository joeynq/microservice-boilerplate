import { AnyClass } from "@shared/utils";
import { Controller } from "@tsed/di";
import { PluralName, SingularName } from "./Resource";
import { Name } from "@tsed/schema";
import { useDecorators } from "@tsed/core";

export function RestController(resource: AnyClass) {
  return useDecorators(
    Controller(`/${resource.prototype[PluralName]}`.toLowerCase()),
    Name(resource.prototype[SingularName]),
  );
}
