import type { messageProps } from "../types/components/message";

const Message = ({ text, status }: messageProps) => {
  if (!status) return null;

  const colors =
    status === "error"
      ? "bg-danger-50 text-danger-600"
      : "bg-success-50 text-success-600";

  return (
    <p className={`rounded-lg px-3 py-2 text-eyebrow font-semibold ${colors}`}>
      {status === "error" ? "✕ " : "✓ "}
      {text}
    </p>
  );
};

export default Message;
