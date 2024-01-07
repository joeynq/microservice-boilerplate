import { AnyClass } from "@shared/utils";
import { useDecorators } from "@tsed/core";
import { Put, Redirect } from "@tsed/schema";
import { PluralName, SingularName } from "./Resource";

export function UpdateAttribute(resource: AnyClass, attribute: string) {
  const name = resource.prototype[SingularName];
  const plural = resource.prototype[PluralName];
  return useDecorators(
    Put(`/:${name.toLowerCase()}_id/attributes/${attribute}`),
    Redirect(303, `/api/${plural.toLowerCase()}/:${name.toLowerCase()}_id`),
  );
}
