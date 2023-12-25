import { EntityManager } from "@mikro-orm/core";
import { $log, BeforeRoutesInit } from "@tsed/common";
import {
  Constant,
  Inject,
  Injectable,
  InjectorService,
  Module,
} from "@tsed/di";
import { Em } from "@tsed/mikro-orm";
import { Domain } from "../requireDomain";

@Module()
class ServicesModule implements BeforeRoutesInit {
  @Em() protected em: EntityManager;
  @Inject() protected injector: InjectorService;
  @Constant("domains") protected domains: Domain[];

  $beforeRoutesInit() {
    this.domains.forEach((domain) => {
      domain.services?.forEach((Service) => {
        const serviceName = `I${Service.name}`;
        $log.info(`Initializing service ${serviceName.toString()}`);
        const service = this.injector.get(serviceName);
        service.init(this.em);
      });
    });
  }
}

export interface UseDomainOptions {
  domains: Domain[];
}

export const useDomain = (
  options: UseDomainOptions,
): Partial<TsED.Configuration> => {
  options.domains.forEach((domain) => {
    domain.services?.forEach((Service) => {
      const serviceName = `I${Service.name}`;
      $log.info(`Registering service ${serviceName}`, Service);
      Injectable({ provide: serviceName })(Service);
    });
  });
  return {
    imports: [ServicesModule],
    domains: options.domains,
  };
};
