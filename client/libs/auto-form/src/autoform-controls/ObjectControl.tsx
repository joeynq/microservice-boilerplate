import { Flex, FlexProps, Text } from "@mantine/core";
import { JSONSchemaType } from "ajv";
import { Fragment, forwardRef } from "react";
import { ControlMapper } from "../autoform/controls-mapper";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface ObjectControlProps extends ControlProps<object, FlexProps> {}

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
        {Object.keys(properties as Record<string, JSONSchemaType<unknown>>).map(
          (key) => {
            const propertyProps = properties[key];
            return (
              <Fragment key={key}>
                {ControlMapper.render({
                  schema: propertyProps,
                  required: required?.includes(key),
                  name: name ? `${name}.${key}` : key,
                })}
              </Fragment>
            );
          },
        )}
      </Flex>
    );
  },
);
