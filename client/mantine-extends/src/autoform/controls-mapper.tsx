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
    component: (props) => <ObjectControl {...props} />,
  },
  {
    match: array(),
    component: (props) => <ArrayControl {...props} />,
  },
  {
    match: boolean(),
    component: (props) => <BooleanControl {...props} />,
  },
  {
    match: integer(),
    component: (props) => <NumberControl {...props} />,
  },
  {
    match: number(),
    component: (props) => <NumberControl {...props} hideControls />,
  },
  {
    match: file(),
    component: (props) => <FileControl {...props} multiple={false} />,
  },
  {
    match: string("date"),
    component: (props) => <DateControl {...props} />,
  },
  {
    match: string("date-time"),
    component: (props) => <DateTimeControl {...props} />,
  },
  {
    match: string("time"),
    component: (props) => <TimeControl {...props} />,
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
    component: (props) => <TextControl {...props} />,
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
