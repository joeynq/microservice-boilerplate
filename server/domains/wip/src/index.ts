import * as allEntities from "./entities";
import * as allValueObjects from "./value-objects";
import * as allServices from "./services";

export * from "./exceptions";

export const entities = Object.values(allEntities);
export const valueObjects = Object.values(allValueObjects);
export const services = Object.values(allServices);
