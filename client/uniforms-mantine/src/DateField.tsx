import {
  DateInput,
  DateInputProps,
  DateTimePicker,
  DateTimePickerProps,
  DateValue,
} from "@mantine/dates";
import omit from "lodash/omit";
import { FieldProps, connectField, filterDOMProps } from "uniforms";

type DateFieldType = "date" | "datetime-local" | "datetime";

export type DateFieldProps = FieldProps<
  DateValue,
  DateInputProps | DateTimePickerProps,
  {
    max?: Date;
    min?: Date;
    type?: DateFieldType;
    placeholder?: string;
  }
>;

const isDateInputProps = (props: any): props is DateInputProps =>
  props.type === "date";

function DateField({
  label,
  max,
  min,
  onChange,
  error,
  ...props
}: DateFieldProps) {
  return isDateInputProps(props) ? (
    <DateInput
      label={label}
      maxDate={max}
      minDate={min}
      onChange={onChange}
      {...filterDOMProps(props)}
    />
  ) : (
    <DateTimePicker
      label={label}
      minDate={min}
      maxDate={max}
      onChange={onChange}
      {...omit(filterDOMProps(props), ["labels"])}
    />
  );
}

export default connectField<DateFieldProps>(DateField, { kind: "leaf" });
