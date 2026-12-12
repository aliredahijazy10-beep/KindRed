type selectOption = { value: string; label: string };

type selectProps = {
  value: string;
  options: selectOption[];
  setValue: (value: string) => void;
  className?: string;
};

export type { selectOption, selectProps };