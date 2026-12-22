import type {
  donorHistorySummaryType,
  donorResponseType,
} from "../apis/responses/donor_history";

type donorHistoryInitialState = {
  loading: boolean;
  error: string | null;
  responses: donorResponseType[];
  summary: donorHistorySummaryType | null;
};

export type { donorHistoryInitialState };
