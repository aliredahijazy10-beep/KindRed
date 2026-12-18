import Badge from "./Badge";
import type { requestCardProps } from "../types/components/request_card";
import type { badgeTone } from "../types/components/badge";
import type {
  responseStatusType,
  urgencyType,
} from "../types/apis/requests/donor_requests";
import {
  BLOOD_TYPE_LABELS,
  RESPONSE_LABELS,
  URGENCY_LABELS,
  formatDate,
  formatDateTime,
} from "../utils/labels";

const URGENCY_TONES: Record<urgencyType, badgeTone> = {
  critical: "red",
  high: "amber",
  standard: "gray",
};

const RESPONSE_TONES: Record<responseStatusType, badgeTone> = {
  pending: "amber",
  accepted: "green",
  donated: "green",
  rejected: "gray",
  cancelled: "gray",
};

const RequestCard = ({ request, onHelp, loading }: requestCardProps) => {
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-white p-6">
      {/* top row: reference + urgency */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-eyebrow font-medium text-ink-muted">
          RQ-{request.id} · Open
        </p>
        <Badge
          text={URGENCY_LABELS[request.urgency]}
          tone={URGENCY_TONES[request.urgency]}
        />
      </div>

      {/* blood type tile + patient */}
      <div className="mt-5 flex items-center gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-2xl text-brand">
          {BLOOD_TYPE_LABELS[request.blood_type]}
        </div>
        <div>
          <h3 className="text-2xl font-medium text-ink">
            {request.patient_name}
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            {request.units_needed} units needed · {request.city}
          </p>
        </div>
      </div>

      {/* hospital + deadline */}
      <div className="mt-5 space-y-3 text-sm text-ink">
        <p>🏥 {request.hospital_name}</p>
        <p>📅 Needed by {formatDateTime(request.needed_by_date)}</p>
      </div>

      <p className="mt-5 border-t border-line pt-5 text-eyebrow text-ink-subtle">
        {request.created_by} · Created {formatDate(request.created_at)}
      </p>

      {/* bottom row: my response, or the "I can help" button */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        {request.my_response && request.my_response != "cancelled" ? (
          <Badge
            text={`Your response: ${RESPONSE_LABELS[request.my_response]}`}
            tone={RESPONSE_TONES[request.my_response]}
          />
        ) : (
          <>
            <p className="text-eyebrow text-ink-muted">
              Your help could make a difference.
            </p>
            <button
              onClick={onHelp}
              disabled={loading}
              className="rounded-lg bg-brand px-4 py-2 text-eyebrow font-semibold text-white hover:bg-brand-dark hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Sending..." : "♡ I can help"}
            </button>
          </>
        )}
      </div>
    </article>
  );
};

export default RequestCard;
