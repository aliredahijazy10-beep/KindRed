type textFieldProps = {
  value: string;
  defaultValue?: string;
  placeholder?: string;
  type?: "text" | "password" | "email" | "number" | "tel";
  setText: React.Dispatch<React.SetStateAction<string>>;
  className?: string;
};

export type { textFieldProps };
