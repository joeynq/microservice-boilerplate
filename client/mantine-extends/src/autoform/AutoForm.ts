import { UseFormReturnType } from "@mantine/form";
import { JSONSchemaType } from "ajv";
import { ControlMapper } from "./controls-mapper";

export interface AutoFormProps<T> {
  form: UseFormReturnType<T>;
  schema: JSONSchemaType<any>;
  name: string;
}

export const AutoForm = <T>({ form, schema, name }: AutoFormProps<T>) => {
  return ControlMapper.render({ schema, name, formContext: form });
};
