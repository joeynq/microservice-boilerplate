import { ensure, ensureTruthy } from "@shared/utils/ensure";
import { type AnyClass } from "@shared/utils/object";

export interface Domain {
  entities: AnyClass[];
  services?: AnyClass[];
  models?: AnyClass[];
  dtos?: AnyClass[];
  events?: AnyClass[];
  exceptions?: AnyClass[];
}
type DomainComponent = keyof Domain;

export const requireDomain = (
  domainName: string,
  components: DomainComponent[] = ["entities"],
) => {
  const domain = require.main?.require(domainName) as Domain;
  ensure(
    domain,
    `Domain "${domainName}" not found. Did you forget to add it to the package.json?`,
  );
  ensureTruthy(
    components.some((c) => !!domain[c]),
    `Domain "${domainName}" does not have all required components`,
  );

  return domain as Domain;
};
