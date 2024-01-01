import Ajv from "ajv";
import addFormats from "ajv-formats";
import draft6MetaSchema from "ajv/dist/refs/json-schema-draft-06.json";

export const ajv = new Ajv({
  allErrors: true,
  useDefaults: true,
});

ajv.addMetaSchema(draft6MetaSchema);
addFormats(ajv);
