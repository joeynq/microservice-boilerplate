import { Group, Text, rem } from "@mantine/core";
import { Dropzone, DropzoneProps, FileWithPath } from "@mantine/dropzone";
import { IStringSchemaProperty } from "@shared/json-schema";
import { IconPhoto, IconUpload, IconX } from "@tabler/icons-react";
import { forwardRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";
import { useFormError } from "@ui/form-utils";

export interface FileControlProps
  extends ControlProps<
    IStringSchemaProperty,
    Omit<DropzoneProps, "onDrop" | "onChange">
  > {
  onChange?: (value?: ArrayBuffer) => void;
}

export const FileControl = forwardRef<HTMLDivElement, FileControlProps>(
  (props: FileControlProps, ref) => {
    const { onChange, description, ...other } = controlProps(props);
    const { control, formState } = useFormContext();
    const getError = useFormError(formState);

    const handleDrop = async (files: FileWithPath[]) => {
      if (files.length > 0) {
        onChange?.(await files[0]?.arrayBuffer());
      }
    };

    return (
      <Controller
        name={props.name!}
        control={control}
        render={({ field }) => (
          <Dropzone ref={ref} onDrop={handleDrop} {...other}>
            <Group
              justify="center"
              gap="xl"
              mih={220}
              style={{ pointerEvents: "none" }}
            >
              <Dropzone.Accept>
                <IconUpload
                  style={{
                    width: rem(52),
                    height: rem(52),
                    color: "var(--mantine-color-blue-6)",
                  }}
                  stroke={1.5}
                />
              </Dropzone.Accept>
              <Dropzone.Reject>
                <IconX
                  style={{
                    width: rem(52),
                    height: rem(52),
                    color: "var(--mantine-color-red-6)",
                  }}
                  stroke={1.5}
                />
              </Dropzone.Reject>
              <Dropzone.Idle>
                <IconPhoto
                  style={{
                    width: rem(52),
                    height: rem(52),
                    color: "var(--mantine-color-dimmed)",
                  }}
                  stroke={1.5}
                />
              </Dropzone.Idle>

              <div>
                <Text size="xl" inline>
                  Drag images here or click to select files
                </Text>
                <Text size="sm" c="dimmed" inline mt={7}>
                  {description}
                </Text>
              </div>
            </Group>
          </Dropzone>
        )}
      />
    );
  },
);
