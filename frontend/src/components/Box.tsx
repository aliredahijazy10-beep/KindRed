import type { boxProps } from "../types/components/box";

const Box = ({ height, width, children, className }: boxProps) => {
    return (
        <section style={{ height, width }} className={className}>
            {children}
        </section>
    )
}

export default Box;