import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Select from "../../components/Select";
import RequestCard from "../../components/RequestCard";
import Message from "../../components/Message";
import Badge from "../../components/Badge";
import type { messageProps } from "../../types/components/message";
import type { donorRequestsFiltersType } from "../../types/apis/requests/donor_requests";
import { respondToRequestApi } from "../../utils/apis/requests/respond_to_request_apis";
import {
  BLOOD_TYPE_LABELS,
  BLOOD_TYPE_OPTIONS,
  URGENCY_OPTIONS,
} from "../../utils/labels";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import {
  getDonorRequests,
  NO_FILTERS,
  updateFilters,
  updateMyResponseInState,
} from "../../redux/features/donor_requests/donor_requests_slice";

const DonorRequests = () => {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const { requests, cities, filters, loading, error } = useAppSelector(
    (state) => state.donorRequests,
  );
  const [message, setMessage] = useState<messageProps>({
    text: "",
    status: null,
  });
  const [sendingId, setSendingId] = useState<number | null>(null);

  // draft = selected in the dropdowns, filters = applied
  const [draft, setDraft] = useState<donorRequestsFiltersType>(filters);

  // Load when the page opens, and again when the applied filters change
  useEffect(() => {
    const load = async () => {
      const result = await dispatch(getDonorRequests(filters)).unwrap();
      if (result.unauthorized) navigate("/");
    };
    load();
  }, [filters]);

  const apply_filters = () => dispatch(updateFilters(draft));

  const reset_filters = () => {
    setDraft(NO_FILTERS);
    dispatch(updateFilters(NO_FILTERS));
  };

  const i_can_help = async (request_id: number) => {
    setSendingId(request_id);
    const result = await respondToRequestApi(request_id);
    setSendingId(null);

    if (result.status == "error") {
      if (result.unauthorized) {
        navigate("/");
        return;
      }
      setMessage({ status: "error", text: result.text });
      return;
    }

    dispatch(updateMyResponseInState({ request_id, my_response: "pending" }));
    setMessage({ status: "success", text: result.text });
  };

  const confirmed = requests.find((r) => r.my_response == "accepted");
  const cityOptions = [
    { value: "", label: "All cities" },
    ...cities.map((city) => ({ value: city, label: city })),
  ];
  const activeFilters = [
    filters.blood_type ? BLOOD_TYPE_LABELS[filters.blood_type] : "",
    filters.city,
  ].filter(Boolean);

  return (
    <>
      {/* ---------- Page header ---------- */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-eyebrow font-semibold text-brand">
            YOUR KINDRED / REQUESTS
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-ink">
            Someone nearby needs you.
          </h1>
          <p className="mt-3 text-ink-muted">
            Find a request, offer your help, and let the care team guide the
            next step.
          </p>
        </div>
        {activeFilters.length > 0 && (
          <Badge text={activeFilters.join(" · ")} tone="red" className="mt-8" />
        )}
      </div>

      {/* ---------- "You're confirmed" notice ---------- */}
      {confirmed && (
        <div className="mb-7 flex gap-3 rounded-xl bg-sage p-5">
          <span className="text-sage-ink">🛡</span>
          <div>
            <p className="text-sm font-semibold text-ink">
              You're confirmed for {confirmed.patient_name}'s request.
            </p>
            <p className="mt-1 text-eyebrow text-ink-muted">
              Please contact {confirmed.hospital_name}'s donation team to
              arrange your visit. A response is not a booked appointment.
            </p>
          </div>
        </div>
      )}

      {/* ---------- Filters ---------- */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 md:flex-row md:items-end">
        <label className="flex flex-1 flex-col gap-2 text-eyebrow text-ink">
          Blood type
          <Select
            value={draft.blood_type}
            options={BLOOD_TYPE_OPTIONS}
            setValue={(value) =>
              setDraft({
                ...draft,
                blood_type: value as donorRequestsFiltersType["blood_type"],
              })
            }
          />
        </label>
        <label className="flex flex-1 flex-col gap-2 text-eyebrow text-ink">
          City
          <Select
            value={draft.city}
            options={cityOptions}
            setValue={(value) => setDraft({ ...draft, city: value })}
          />
        </label>
        <label className="flex flex-1 flex-col gap-2 text-eyebrow text-ink">
          Urgency
          <Select
            value={draft.urgency}
            options={URGENCY_OPTIONS}
            setValue={(value) =>
              setDraft({
                ...draft,
                urgency: value as donorRequestsFiltersType["urgency"],
              })
            }
          />
        </label>
        <button
          onClick={apply_filters}
          className="h-9 rounded-lg bg-brand px-5 text-eyebrow font-semibold text-white hover:bg-brand-dark hover:cursor-pointer"
        >
          Apply filters
        </button>
        <button
          onClick={reset_filters}
          className="h-9 px-2 text-eyebrow text-brand hover:underline hover:cursor-pointer"
        >
          Reset
        </button>
      </div>

      {/* ---------- Result count + message ---------- */}
      <div className="mt-8 mb-5 flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">
          {loading && requests.length == 0
            ? "Loading..."
            : `${requests.length} matching requests`}
        </p>
        <p className="text-eyebrow text-ink-muted">Sort: Newest first ↓</p>
      </div>
      <div className="mb-5">
        <Message status={message.status} text={message.text} />
      </div>

      {/* ---------- Cards (or error / empty) ---------- */}
      {error ? (
        <Message status="error" text={error} />
      ) : !loading && requests.length == 0 ? (
        <div className="rounded-2xl border border-line bg-white p-10 text-center text-ink-muted">
          No open requests match these filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {requests.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              loading={sendingId == request.id}
              onHelp={() => i_can_help(request.id)}
            />
          ))}
        </div>
      )}

      <p className="mt-9 text-eyebrow text-ink-muted">
        Not seeing the right request? Try another city or blood type. Medical
        staff confirm compatibility and final eligibility before every donation.
      </p>
    </>
  );
};

export default DonorRequests;
