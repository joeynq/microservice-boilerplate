import { Name } from "@tsed/schema";

export const SingularName = Symbol("SingularName");
export const PluralName = Symbol("PluralName");

export function Resource(singular: string, plural?: string) {
  return (target: any) => {
    target.prototype[SingularName] = singular;
    target.prototype[PluralName] = plural || `${singular}s`;
    Name(singular)(target);
  };
}
