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

export const controls: ControlsMapper[] = [
  {
    match: object(),
    component: ObjectControl,
  },
  {
    match: array(),
    component: ArrayControl,
  },
  {
    match: boolean(),
    component: BooleanControl,
  },
  {
    match: integer(),
    component: NumberControl,
  },
  {
    match: number(),
    component: NumberControl,
  },
  {
    match: file(),
    component: (props) => <FileControl {...props} multiple={false} />,
  },
  {
    match: string("date"),
    component: DateControl,
  },
  {
    match: string("date-time"),
    component: DateTimeControl,
  },
  {
    match: string("time"),
    component: TimeControl,
  },
  {
    match: string("password"),
    component: (props) => <TextControl {...props} type="password" />,
  },
  {
    match: string("email"),
    component: (props) => <TextControl {...props} type="email" />,
  },
  {
    match: string(),
    component: TextControl,
  },
];

export const ControlMapper = {
  controls,
  render: (props: ControlProps<unknown, unknown>) => {
    const found = controls.find((control) => control.match(props.schema));
    if (!found) {
      return <TextControl {...props} />;
    }
    return <found.component {...props} />;
  },
};
