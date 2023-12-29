import { InputWrapper, InputWrapperProps } from "@mantine/core";
import { RichTextEditor } from "@mantine/tiptap";
import Placeholder from "@tiptap/extension-placeholder";
import { BubbleMenu, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Ref } from "react";
import { FieldProps, connectField, filterDOMProps } from "uniforms";

export type LongTextFieldProps = FieldProps<
  string,
  InputWrapperProps,
  {
    inputRef?: Ref<HTMLDivElement>;
    placeholder?: string;
  }
>;

function LongTextField({
  disabled,
  id,
  inputRef,
  label,
  name,
  onChange,
  placeholder,
  readOnly,
  value,
  ...props
}: LongTextFieldProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: placeholder }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editable: !disabled && !readOnly,
  });
  return (
    <InputWrapper label={label} id={id} {...filterDOMProps(props)}>
      <RichTextEditor editor={editor}>
        {editor && (
          <BubbleMenu editor={editor}>
            <RichTextEditor.ControlsGroup>
              <RichTextEditor.Bold />
              <RichTextEditor.Italic />
              <RichTextEditor.Link />
            </RichTextEditor.ControlsGroup>
          </BubbleMenu>
        )}
        <RichTextEditor.Content />
      </RichTextEditor>
    </InputWrapper>
  );
}

export default connectField<LongTextFieldProps>(LongTextField, {
  kind: "leaf",
});
