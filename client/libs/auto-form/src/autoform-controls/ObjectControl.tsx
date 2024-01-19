import { Flex, FlexProps, Text } from "@mantine/core";
import { IObjectSchemaProperty, ISchemaProperty } from "@shared/json-schema";
import { Fragment, forwardRef } from "react";
import { ControlMapper } from "../autoform/controls-mapper";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface ObjectControlProps
  extends ControlProps<IObjectSchemaProperty, FlexProps> {}

export const ObjectControl = forwardRef<HTMLDivElement, ObjectControlProps>(
  (props: ObjectControlProps, ref) => {
    const { title, description, name, ...other } = controlProps(props);
    const {
      schema: { properties, required },
    } = props;
    return (
      <Flex direction="column" gap="md" ref={ref} {...other}>
        {title && <Text>{title}</Text>}
        {description && <Text>{description}</Text>}
        {Object.keys(
          properties as Record<string, ISchemaProperty<unknown>>,
        ).map((key) => {
          const propertyProps = properties[key];
          if (!propertyProps) {
            return null;
          }
          return (
            <Fragment key={key}>
              {ControlMapper.render({
                schema: propertyProps,
                required: required?.includes(key),
                name: name ? `${name}.${key}` : key,
              })}
            </Fragment>
          );
        })}
      </Flex>
    );
  },
);
