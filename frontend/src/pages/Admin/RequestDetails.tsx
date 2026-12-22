import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import Badge from "../../components/Badge";
import Message from "../../components/Message";
import type { messageProps } from "../../types/components/message";
import type {
  adminRequestType,
  requestResponderType,
} from "../../types/apis/requests/admin_requests";
import type { responseStatusType } from "../../types/apis/requests/donor_requests";
import { getRequestResponsesApi } from "../../utils/apis/requests/get_request_responses_apis";
import { closeRequestApi } from "../../utils/apis/requests/close_request_apis";
import { updateResponseStatusApi } from "../../utils/apis/responses/update_response_status_apis";
import {
  BLOOD_TYPE_LABELS,
  REQUEST_STATUS_LABELS,
  RESPONSE_LABELS,
  URGENCY_LABELS,
  formatDate,
  formatDateTime,
} from "../../utils/labels";
import {
  REQUEST_STATUS_TONES,
  RESPONSE_TONES,
  URGENCY_TONES,
} from "../../utils/tones";
import { useAppDispatch } from "../../redux/store/hooks";
import { updateRequestInState } from "../../redux/features/admin_requests/admin_requests_slice";

type decisionType = "accepted" | "rejected" | "donated";

// Which buttons to show for each response status (same rules as the backend)
const ACTIONS: Record<
  responseStatusType,
  { status: decisionType; label: string }[]
> = {
  pending: [
    { status: "accepted", label: "Accept" },
    { status: "rejected", label: "Decline" },
  ],
  accepted: [
    { status: "donated", label: "Mark donated" },
    { status: "rejected", label: "Decline" },
  ],
  rejected: [{ status: "accepted", label: "Accept" }],
  donated: [],
  cancelled: [],
};

const RequestDetails = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { request_id } = useParams(); // the :request_id part of the URL

  const [request, setRequest] = useState<adminRequestType | null>(null);
  const [responders, setResponders] = useState<requestResponderType[]>([]);
  const [error, setError] = useState<string>("");
  const [message, setMessage] = useState<messageProps>({
    text: "",
    status: null,
  });
  const [busy, setBusy] = useState<boolean>(false); // true while a button's request runs

  const load = async () => {
    const result = await getRequestResponsesApi(request_id ?? "");

    if (result.status == "error") {
      if (result.unauthorized) {
        navigate("/admin_login");
        return;
      }
      setError(result.text || "Something went wrong");
      return;
    }

    setError("");
    setRequest(result.request ?? null);
    setResponders(result.responders ?? []);
    // keep the shared list (Requests and Old requests pages) up to date too
    if (result.request) dispatch(updateRequestInState(result.request));
  };

  useEffect(() => {
    load();
  }, [request_id]);

  // Accept / Decline / Mark donated
  const update_response = async (response_id: number, status: decisionType) => {
    setBusy(true);
    const result = await updateResponseStatusApi(response_id, status);
    setBusy(false);

    if (result.unauthorized) {
      navigate("/admin_login");
      return;
    }
    setMessage({ status: result.status, text: result.text });
    if (result.status == "success") load(); // refresh the counts and the list
  };

  // Mark fulfilled / Cancel request
  const close_request = async (status: "fulfilled" | "cancelled") => {
    if (!request) return;
    const question =
      status == "fulfilled"
        ? "Mark this request as fulfilled? Donors will no longer see it."
        : "Cancel this request? Donors will no longer see it.";
    if (!window.confirm(question)) return;

    setBusy(true);
    const result = await closeRequestApi(request.id, status);
    setBusy(false);

    if (result.unauthorized) {
      navigate("/admin_login");
      return;
    }
    setMessage({ status: result.status, text: result.text });
    if (result.status == "success") load();
  };

  if (error) {
    return (
      <>
        <Message status="error" text={error} />
        <button
          onClick={() => navigate("/admin_requests")}
          className="mt-6 text-sm text-forest-700 hover:underline hover:cursor-pointer"
        >
          ← Back to requests
        </button>
      </>
    );
  }

  if (!request) {
    return <p className="text-ink-muted">Loading...</p>;
  }

  return (
    <>
      <button
        onClick={() => navigate("/admin_requests")}
        className="mb-6 text-sm text-forest-700 hover:underline hover:cursor-pointer"
      >
        ← Back to requests
      </button>

      {/* ---------- Request summary ---------- */}
      <section className="rounded-2xl border border-line bg-white p-5 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-3xl text-brand">
              {BLOOD_TYPE_LABELS[request.blood_type]}
            </div>
            <div>
              <p className="text-eyebrow text-ink-muted">
                RQ-{request.id} · Created {formatDate(request.created_at)}
              </p>
              <h1 className="mt-1 text-3xl font-semibold text-ink">
                {request.patient_name}
              </h1>
              <p className="mt-1 text-sm text-ink-muted">
                {request.units_needed} units · 🏥 {request.hospital_name},{" "}
                {request.city} · 📅 Needed by{" "}
                {formatDateTime(request.needed_by_date)}
              </p>
            </div>
          </div>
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

        {/* close buttons, only while the request is open */}
        {request.status == "open" && (
          <div className="mt-6 flex justify-end gap-3 border-t border-line pt-6">
            <button
              onClick={() => close_request("cancelled")}
              disabled={busy}
              className="rounded-lg px-4 py-2 text-sm text-ink-muted hover:text-ink hover:cursor-pointer disabled:opacity-50"
            >
              Cancel request
            </button>
            <button
              onClick={() => close_request("fulfilled")}
              disabled={busy}
              className="rounded-lg bg-forest-800 px-4 py-2 text-sm font-semibold text-white hover:bg-forest-700 hover:cursor-pointer disabled:opacity-50"
            >
              ✓ Mark fulfilled
            </button>
          </div>
        )}
      </section>

      <div className="mt-6">
        <Message status={message.status} text={message.text} />
      </div>

      {/* ---------- Donors who responded ---------- */}
      <h2 className="mt-8 mb-4 text-xl font-semibold text-ink">
        Donors who responded ({request.responses.total})
      </h2>

      {responders.length == 0 ? (
        <div className="rounded-2xl border border-line bg-white p-10 text-center text-ink-muted">
          No donors have responded yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-canvas-muted text-eyebrow text-ink-muted">
              <tr>
                <th className="px-5 py-3">Donor</th>
                <th className="px-5 py-3">Blood</th>
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Last donation</th>
                <th className="px-5 py-3">Responded</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {responders.map((donor) => (
                <tr key={donor.response_id} className="border-t border-line">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">{donor.donor_name}</p>
                    <p className="text-eyebrow text-ink-muted">{donor.city}</p>
                  </td>
                  <td className="px-5 py-4">
                    {donor.blood_type
                      ? BLOOD_TYPE_LABELS[donor.blood_type]
                      : "Unknown"}
                  </td>
                  <td className="px-5 py-4">
                    <p>{donor.phone}</p>
                    <p className="text-eyebrow text-ink-muted">{donor.email}</p>
                  </td>
                  <td className="px-5 py-4">
                    {donor.last_donation_date
                      ? formatDate(donor.last_donation_date)
                      : "—"}
                  </td>
                  <td className="px-5 py-4">
                    {formatDate(donor.responded_at)}
                  </td>
                  <td className="px-5 py-4">
                    <Badge
                      text={RESPONSE_LABELS[donor.status]}
                      tone={RESPONSE_TONES[donor.status]}
                    />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      {ACTIONS[donor.status].map((action) => (
                        <button
                          key={action.status}
                          onClick={() =>
                            update_response(donor.response_id, action.status)
                          }
                          disabled={busy}
                          className={`rounded-lg px-3 py-1.5 text-eyebrow font-semibold hover:cursor-pointer disabled:opacity-50 ${
                            action.status == "rejected"
                              ? "border border-line text-ink-muted hover:text-ink"
                              : "bg-forest-800 text-white hover:bg-forest-700"
                          }`}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default RequestDetails;
