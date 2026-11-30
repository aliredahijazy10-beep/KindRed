import type { titleProps } from "../types/components/title";

const Title = ({ title, className }: titleProps) => {
  return <h1 className={className}>{title}</h1>;
};

export default Title;
