import type { messageProps } from "../types/components/message";

const Message = ({ text, status }: messageProps) => {
    if (!status) return <></>;
    if (status==="error") return (
        <h4 className="text-red">{text}</h4>
    )
    return (
        <h4 className="text-green">{text}</h4>
    )
}

export default Message;