import { AnyClass } from "@shared/utils";
import { Controller } from "@tsed/di";
import { PluralName } from "./Resource";

export function RestController(resource: AnyClass) {
  return (target: AnyClass) => {
    Controller(`/${resource.prototype[PluralName]}`.toLowerCase())(target);
  };
}
