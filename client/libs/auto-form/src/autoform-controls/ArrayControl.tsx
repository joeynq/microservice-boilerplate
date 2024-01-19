import { Flex, FlexProps, Text } from "@mantine/core";
import { IArraySchemaProperty, ISchemaProperty } from "@shared/json-schema";
import { forwardRef } from "react";
import { ControlMapper } from "../autoform/controls-mapper";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface ArrayControlProps
  extends ControlProps<IArraySchemaProperty, FlexProps> {}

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
        {Object.keys(
          items as unknown as Record<string, ISchemaProperty<any>>,
        ).map((key) => {
          const propertyProps = items[key];
          return ControlMapper.render({
            key,
            ...propertyProps,
            name: `${name}.${key}`,
          });
        })}
      </Flex>
    );
  },
);
