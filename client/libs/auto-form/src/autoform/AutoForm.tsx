import { IObjectSchemaProperty } from "@shared/json-schema";
import { FormProvider, UseFormReturn } from "react-hook-form";
import { ControlMapper } from "./controls-mapper";

export interface AutoFormProps<T extends Record<string, any>> {
  form: UseFormReturn<T>;
  schema: IObjectSchemaProperty;
}

export function AutoForm<T extends Record<string, any>>({
  form,
  schema,
}: AutoFormProps<T>) {
  return (
    <FormProvider {...form}>{ControlMapper.render({ schema })}</FormProvider>
  );
}
