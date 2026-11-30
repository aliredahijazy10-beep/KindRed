import type { boxProps } from "../types/components/box";

const Box = ({ height, children, className }: boxProps) => {
    return (
        <section style={{ height }} className={className}>
            {children}
        </section>
    )
}

export default Box;