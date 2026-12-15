import type { donorResponseType } from "../apis/responses/donor_history";

type historyCardProps = {
  response: donorResponseType;
  onWithdraw: () => void;
  loading?: boolean; // true while "Withdraw" is being sent
};

export type { historyCardProps };
