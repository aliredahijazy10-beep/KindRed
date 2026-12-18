import Badge from "./Badge";
import type { adminRequestCardProps } from "../types/components/admin_request_card";
import {
  BLOOD_TYPE_LABELS,
  REQUEST_STATUS_LABELS,
  URGENCY_LABELS,
  formatDate,
  formatDateTime,
} from "../utils/labels";
import { REQUEST_STATUS_TONES, URGENCY_TONES } from "../utils/tones";

const AdminRequestCard = ({ request, onView }: adminRequestCardProps) => {
  const { total, pending, accepted, donated } = request.responses;

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-white p-6">
      {/* top row: reference + status + urgency */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-eyebrow font-medium text-ink-muted">
          RQ-{request.id} · Created {formatDate(request.created_at)}
        </p>
        <div className="flex gap-2">
          <Badge
            text={REQUEST_STATUS_LABELS[request.status]}
            tone={REQUEST_STATUS_TONES[request.status]}
          />
          <Badge
            text={URGENCY_LABELS[request.urgency]}
            tone={URGENCY_TONES[request.urgency]}
          />
        </div>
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

      <div className="mt-5 space-y-3 text-sm text-ink">
        <p>🏥 {request.hospital_name}</p>
        <p>📅 Needed by {formatDateTime(request.needed_by_date)}</p>
      </div>

      {/* bottom row: response counts + button */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <p className="text-eyebrow text-ink-muted">
          <span className="font-semibold text-ink">{total} responses</span>
          {" · "}
          {pending} pending · {accepted} accepted · {donated} donated
        </p>
        <button
          onClick={onView}
          className="rounded-lg bg-forest-800 px-4 py-2 text-eyebrow font-semibold text-white hover:bg-forest-700 hover:cursor-pointer"
        >
          View donors →
        </button>
      </div>
    </article>
  );
};

export default AdminRequestCard;
