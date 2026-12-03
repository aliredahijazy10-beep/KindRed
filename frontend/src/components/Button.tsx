import type { buttonProps } from "../types/components/button";

const Button = ({ title, className, onClick }: buttonProps) => {
  return (
    <button
      className={className}
      onClick={() => {
        onClick?.();
      }}
    >
      {title}
    </button>
  );
};

export default Button;
