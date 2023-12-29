import {
  Checkbox,
  Group,
  InputWrapper,
  InputWrapperProps,
  MultiSelect,
  MultiSelectProps,
  Radio,
  RadioGroupProps,
  Select,
  SelectProps,
  Stack,
} from "@mantine/core";
import xor from "lodash/xor";
import { Ref } from "react";
import { FieldProps, connectField, filterDOMProps } from "uniforms";
import type { Option } from "./types";

export type SelectFieldProps = FieldProps<
  string | string[],
  SelectProps | MultiSelectProps | InputWrapperProps | RadioGroupProps,
  {
    checkboxes?: boolean;
    inputRef?: Ref<HTMLSelectElement>;
    options?: Option<string>[];
  }
>;

const isCheckboxes = (props: any): props is InputWrapperProps => {
  return !!props.checkboxes && props.fieldType === Array;
};

const isRadios = (props: any): props is RadioGroupProps => {
  return !!props.checkboxes && props.fieldType === String;
};

const isMultiSelect = (props: any): props is MultiSelectProps => {
  return !props.checkboxes && props.fieldType === Array;
};

const isSelect = (props: any): props is SelectProps => {
  return !props.checkboxes && props.fieldType === String;
};

function SelectField(props: SelectFieldProps) {
  const { label, onChange, value, options, defaultValue, ...others } =
    props;

  if (isCheckboxes(others)) {
    return (
      <InputWrapper label={label} {...filterDOMProps(others)}>
        <Stack>
          {options?.map((option) => (
            <Checkbox
              name={props.name}
              checked={value?.includes(option.value)}
              disabled={option.disabled || props.disabled}
              readOnly={props.readOnly}
              key={option.key ?? option.value}
              label={option.label ?? option.value}
              onChange={() => {
                if (!props.readOnly) {
                  onChange(xor([option.value], value));
                }
              }}
            />
          ))}
        </Stack>
      </InputWrapper>
    );
  }

  if (isRadios(others)) {
    return (
      <Radio.Group
        label={label}
        value={String(value)}
        onChange={(value) => {
          if (!props.readOnly) onChange(value);
        }}
        {...filterDOMProps(others)}
      >
        <Group>
          {options?.map((option) => (
            <Radio
              disabled={option.disabled || props.disabled}
              key={option.key ?? option.value}
              label={option.label ?? option.value}
            />
          ))}
        </Group>
      </Radio.Group>
    );
  }

  const opts = options?.map((option) => ({
    label: option.label ?? option.value,
    value: option.value,
    disabled: option.disabled,
  }));

  if (isMultiSelect(others)) {
    return (
      <MultiSelect
        label={label}
        value={!value ? undefined : Array.isArray(value) ? value : [value]}
        data={opts}
        {...filterDOMProps(others)}
      />
    );
  }

  return isSelect(others) ? (
    <Select
      label={label}
      value={value ? String(value) : undefined}
      data={opts}
      {...filterDOMProps(others)}
    />
  ) : null;
}

export default connectField<SelectFieldProps>(SelectField, { kind: "leaf" });
