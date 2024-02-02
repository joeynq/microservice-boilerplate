import { $log } from "@tsed/common";
import { Injectable } from "@tsed/di";
import { Domain } from "../requireDomain";

export interface UseDomainOptions {
  domains: Domain[];
}

export const useDomain = (
  options: UseDomainOptions,
): Partial<TsED.Configuration> => {
  options.domains.forEach((domain) => {
    domain.services?.forEach((Service) => {
      const serviceName = `I${Service.name}` as const;
      $log.info(`Registering service ${serviceName}`, Service);
      Injectable({ provide: serviceName })(Service);
    });
  });
  return {
    domains: options.domains,
  };
};
