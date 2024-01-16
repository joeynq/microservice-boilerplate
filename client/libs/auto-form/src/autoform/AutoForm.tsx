import { JSONSchemaType } from "ajv";
import { ControlMapper } from "./controls-mapper";
import { FormProvider, UseFormReturn } from "react-hook-form";

export interface AutoFormProps<T extends Record<string, any>> {
  form: UseFormReturn<T>;
  schema: JSONSchemaType<any>;
}

export function AutoForm<T extends Record<string, any>>({
  form,
  schema,
}: AutoFormProps<T>) {
  return (
    <FormProvider {...form}>{ControlMapper.render({ schema })}</FormProvider>
  );
}
