import { IObjectSchemaProperty } from "@shared/json-schema";
import { FormProvider, Path, UseFormReturn } from "react-hook-form";
import { ControlMapper } from "./controls-mapper";

export interface AutoFormProps<T extends Record<string, any>> {
  form: UseFormReturn<T>;
  schema: IObjectSchemaProperty;
  name?: Path<T>;
}

export function AutoForm<T extends Record<string, any>>({
  form,
  schema,
  name,
}: AutoFormProps<T>) {
  return (
    <FormProvider {...form}>
      {ControlMapper.render({ schema, name })}
    </FormProvider>
  );
}
