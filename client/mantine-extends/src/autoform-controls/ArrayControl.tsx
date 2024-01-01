import { Flex, FlexProps, Text } from "@mantine/core";
import { forwardRef } from "react";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";
import { JSONSchemaType } from "ajv";
import { ControlMapper } from "../autoform/controls-mapper";

export interface ArrayControlProps
  extends ControlProps<Array<any>, FlexProps> {}

export const ArrayControl = forwardRef<HTMLDivElement, ArrayControlProps>(
  (props: ArrayControlProps, ref) => {
    const { title, description, name } = controlProps(props);
    const {
      schema: { items },
    } = props;
    return (
      <Flex ref={ref} {...props}>
        <Text>{title}</Text>
        <Text>{description}</Text>
        {Object.keys(items as Record<string, JSONSchemaType<unknown>>).map(
          (key) => {
            const propertyProps = items[key];
            return ControlMapper.render({
              key,
              ...propertyProps,
              name: `${name}.${key}`,
            });
          },
        )}
      </Flex>
    );
  },
);
