import Badge from "./Badge";
import type { historyCardProps } from "../types/components/history_card";
import type { responseStatusType } from "../types/apis/requests/donor_requests";
import {
  BLOOD_TYPE_LABELS,
  REQUEST_STATUS_LABELS,
  RESPONSE_LABELS,
  formatDate,
  formatDateTime,
} from "../utils/labels";
import { RESPONSE_TONES } from "../utils/tones";

// A short sentence telling the donor what happens next
const NEXT_STEP: Record<responseStatusType, string> = {
  pending: "The care team is reviewing your response.",
  accepted:
    "You're confirmed. Contact the hospital's donation team to arrange your visit.",
  donated: "Thank you for donating. You helped save a life.",
  rejected:
    "The care team chose another donor this time. Thank you for offering.",
  cancelled: "You withdrew this response.",
};

const HistoryCard = ({ response, onWithdraw, loading }: historyCardProps) => {
  // only active responses on open requests can be withdrawn
  const canWithdraw =
    (response.status == "pending" || response.status == "accepted") &&
    response.request_status == "open";

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:gap-5">
      {/* blood type tile */}
      <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xl text-brand">
        {BLOOD_TYPE_LABELS[response.blood_type]}
      </div>

      {/* request details */}
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold text-ink">
            {response.patient_name}
          </h3>
          <p className="text-eyebrow text-ink-muted">
            RQ-{response.request_id} · Request{" "}
            {REQUEST_STATUS_LABELS[response.request_status].toLowerCase()}
          </p>
        </div>
        <p className="mt-1 text-sm text-ink-muted">
          🏥 {response.hospital_name}, {response.city} · 📅 Needed by{" "}
          {formatDateTime(response.needed_by_date)}
        </p>
        <p className="mt-2 text-eyebrow text-ink">
          {NEXT_STEP[response.status]}
        </p>
        <p className="mt-1 text-eyebrow text-ink-subtle">
          You responded on {formatDate(response.responded_at)} ·{" "}
          {response.organization}
        </p>
      </div>

      {/* status + withdraw */}
      <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
        <Badge
          text={RESPONSE_LABELS[response.status]}
          tone={RESPONSE_TONES[response.status]}
        />
        {canWithdraw && (
          <button
            onClick={onWithdraw}
            disabled={loading}
            className="text-eyebrow text-ink-muted underline hover:text-ink hover:cursor-pointer disabled:opacity-50"
          >
            {loading ? "Withdrawing..." : "Withdraw"}
          </button>
        )}
      </div>
    </article>
  );
};

export default HistoryCard;
