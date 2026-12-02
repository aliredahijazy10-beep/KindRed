import type { textFieldProps } from "../types/components/text_field";

const TextField = ({
  value,
  defaultValue,
  placeholder,
  type,
  setText,
  className,
}: textFieldProps) => {
  return (
    <input
      value={value}
      defaultValue={defaultValue}
      placeholder={placeholder}
      type={type}
      onChange={(e) => setText(e.target.value)}
      className={className}
    />
  );
};

export default TextField;
