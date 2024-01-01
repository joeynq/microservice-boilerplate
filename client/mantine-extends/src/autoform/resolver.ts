import Ajv, { JSONSchemaType, Options } from "ajv";
import type { FormErrors, UseFormInput } from "@mantine/form";
import ajvFormats from "ajv-formats";

export function ajvResolver<T extends Record<string, unknown>>(
  schema: JSONSchemaType<T>,
  ajvOptions: Options = { useDefaults: true },
): UseFormInput<T>["validate"] {
  const ajv = new Ajv(ajvOptions);
  ajvFormats(ajv);

  const validator = ajv.compile(schema);
  return (data: T): FormErrors => {
    const errors: FormErrors = {};
    const valid = validator(data);
    if (!valid) {
      validator.errors?.forEach((error) => {
        if (error.instancePath) {
          errors[error.instancePath.slice(1).replace("/", ".")] = error.message;
        }
      });
    }
    return errors;
  };
}
