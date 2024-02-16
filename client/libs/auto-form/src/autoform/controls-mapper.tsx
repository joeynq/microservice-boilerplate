import {
  IArraySchemaProperty,
  IBooleanSchemaProperty,
  INumberSchemaProperty,
  IObjectSchemaProperty,
  ISchemaProperty,
  IStringSchemaProperty,
  StringFormat,
} from "@shared/json-schema";
import {
  ArrayControl,
  BooleanControl,
  DateControl,
  DateTimeControl,
  FileControl,
  NumberControl,
  ObjectControl,
  TextControl,
  TimeControl,
} from "../autoform-controls";
import { ControlProps, ControlsMapper } from "./types";
import { array, boolean, file, integer, number, object, string } from "./utils";
import { ReactNode } from "react";

export const controls: ControlsMapper[] = [
  {
    match: object(),
    component: (props: ControlProps<IObjectSchemaProperty, any>) => (
      <ObjectControl {...props} />
    ),
  },
  {
    match: array(),
    component: (props: ControlProps<IArraySchemaProperty, any>) => (
      <ArrayControl {...props} />
    ),
  },
  {
    match: boolean(),
    component: (props: ControlProps<IBooleanSchemaProperty, any>) => (
      <BooleanControl {...props} />
    ),
  },
  {
    match: integer(),
    component: (props: ControlProps<INumberSchemaProperty, any>) => (
      <NumberControl {...props} />
    ),
  },
  {
    match: number(),
    component: (props: ControlProps<INumberSchemaProperty, any>) => (
      <NumberControl {...props} hideControls />
    ),
  },
  {
    match: file(),
    component: (props: ControlProps<IStringSchemaProperty, any>) => (
      <FileControl {...props} multiple={false} />
    ),
  },
  {
    match: string(StringFormat.Date),
    component: (props: ControlProps<IStringSchemaProperty, any>) => (
      <DateControl {...props} />
    ),
  },
  {
    match: string(StringFormat.DateTime),
    component: (props: ControlProps<IStringSchemaProperty, any>) => (
      <DateTimeControl {...props} />
    ),
  },
  {
    match: string(StringFormat.Time),
    component: (props: ControlProps<IStringSchemaProperty, any>) => (
      <TimeControl {...props} />
    ),
  },
  {
    match: string(),
    component: (props: ControlProps<IStringSchemaProperty, any>) => (
      <TextControl {...props} />
    ),
  },
  {
    match: string(StringFormat.Email),
    component: (props: ControlProps<IStringSchemaProperty, any>) => (
      <TextControl {...props} type="email" />
    ),
  },
  {
    match: string(),
    component: (props: ControlProps<IStringSchemaProperty, any>) => (
      <TextControl {...props} />
    ),
  },
];

export const ControlMapper = {
  controls,
  render: <SchemaType extends ISchemaProperty, Props>(
    props: ControlProps<SchemaType, Props>,
  ): ReactNode => {
    const found = controls.find((control) => control.match(props.schema));
    if (!found) {
      return <TextControl {...(props as any)} />;
    }
    return <found.component {...props} />;
  },
};
