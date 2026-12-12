type badgeTone = "red" | "amber" | "green" | "gray";

type badgeProps = {
  text: string;
  tone?: badgeTone;
  className?: string;
};

export type { badgeTone, badgeProps };