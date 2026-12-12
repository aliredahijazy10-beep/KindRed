import type { selectProps } from "../types/components/select";

const Select = ({ value, options, setValue, className }: selectProps) => {
  return (
    <select
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className={`h-9 bg-white border border-gray-300 rounded-lg px-2 text-eyebrow focus:outline-none focus:ring-2 ${className || ""}`}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
