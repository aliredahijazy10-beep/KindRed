import type { buttonProps } from "../types/components/button";

const Button = ({ text, className }: buttonProps) => {
    return (
        <button className={className}>{text}</button>
    )
}

export default Button;