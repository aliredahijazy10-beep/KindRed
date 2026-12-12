import type { badgeProps, badgeTone } from "../types/components/badge";

const TONES: Record<badgeTone, string> = {
  red: "bg-brand-100 text-brand",
  amber: "bg-warning-100 text-warning-700",
  green: "bg-success-50 text-success-600",
  gray: "bg-canvas-muted text-ink-muted",
};

const Badge = ({ text, tone = "gray", className }: badgeProps) => {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-eyebrow font-semibold ${TONES[tone]} ${className || ""}`}
    >
      {text}
    </span>
  );
};

export default Badge;
