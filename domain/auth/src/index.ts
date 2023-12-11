import * as allEntities from "./entities";
import * as allValueObjects from "./value-objects";

export const entities = Object.values(allEntities);
export const valueObjects = Object.values(allValueObjects);

export { default as config } from "./config";
