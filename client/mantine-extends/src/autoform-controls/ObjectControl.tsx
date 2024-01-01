import { Flex, FlexProps, Text } from "@mantine/core";
import { forwardRef } from "react";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";
import { JSONSchemaType } from "ajv";
import { ControlMapper } from "../autoform/controls-mapper";

export interface ObjectControlProps extends ControlProps<object, FlexProps> {}

export const ObjectControl = forwardRef<HTMLDivElement, ObjectControlProps>(
  (props: ObjectControlProps, ref) => {
    const { title, description, name } = controlProps(props);
    const {
      schema: { properties, required },
    } = props;
    return (
      <Flex ref={ref} {...props}>
        <Text>{title}</Text>
        <Text>{description}</Text>
        {Object.keys(properties as Record<string, JSONSchemaType<unknown>>).map(
          (key) => {
            const propertyProps = properties[key];
            return ControlMapper.render({
              key,
              ...propertyProps,
              required: required?.includes(key),
              name: `${name}.${key}`,
            });
          },
        )}
      </Flex>
    );
  },
);
