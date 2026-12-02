import type { labelProps } from "../types/components/label.ts";

const Label = ({ className, text }: labelProps) => {
    return (
        <label className={className}>{text}</label>
    )
}

export default Label;