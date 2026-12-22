import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import HistoryCard from "../../components/HistoryCard";
import Message from "../../components/Message";
import type { messageProps } from "../../types/components/message";
import type { donorResponseType } from "../../types/apis/responses/donor_history";
import { withdrawResponseApi } from "../../utils/apis/responses/withdraw_response_apis";
import { formatDate } from "../../utils/labels";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { getDonorHistory } from "../../redux/features/donor_history/donor_history_slice";
import { updateMyResponseInState } from "../../redux/features/donor_requests/donor_requests_slice";

type tabType = "all" | "active" | "donated" | "past";

const TABS: { value: tabType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "donated", label: "Donated" },
  { value: "past", label: "Past" },
];

// Which responses each tab shows
const matchesTab = (response: donorResponseType, tab: tabType) => {
  if (tab == "active")
    return response.status == "pending" || response.status == "accepted";
  if (tab == "donated") return response.status == "donated";
  if (tab == "past")
    return response.status == "rejected" || response.status == "cancelled";
  return true; // "all"
};

const DonorHistory = () => {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  // my responses, from the store
  const { responses, summary, loading, error } = useAppSelector(
    (state) => state.donorHistory,
  );
  const [tab, setTab] = useState<tabType>("all");
  const [message, setMessage] = useState<messageProps>({
    text: "",
    status: null,
  });
  const [sendingId, setSendingId] = useState<number | null>(null);

  const load = async () => {
    const result = await dispatch(getDonorHistory()).unwrap();
    if (result.unauthorized) navigate("/"); 
  };

  // load once, when the page opens
  useEffect(() => {
    load();
  }, []);

  const withdraw = async (response_id: number, request_id: number) => {
    if (
      !window.confirm(
        "Withdraw your response? The care team will no longer count on you for this request.",
      )
    ) {
      return;
    }

    setSendingId(response_id);
    const result = await withdrawResponseApi(response_id);
    setSendingId(null);

    if (result.unauthorized) {
      navigate("/");
      return;
    }
    setMessage({ status: result.status, text: result.text });
    if (result.status == "success") {
      load(); // refresh the list and the numbers
      // the Requests page shows "I can help" again for this request
      dispatch(
        updateMyResponseInState({ request_id, my_response: "cancelled" }),
      );
    }
  };

  // the tab filters what we already have: no new call to the server
  const shown = responses.filter((response) => matchesTab(response, tab));

  return (
    <>
      {/* ---------- Page header ---------- */}
      <p className="text-eyebrow font-semibold text-brand">
        YOUR KINDRED / OLD REQUESTS
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-ink">
        Every time you said "I can help".
      </h1>
      <p className="mt-3 mb-8 text-ink-muted">
        Follow your responses, see what the care team decided, and look back on
        your donations.
      </p>

      {/* ---------- Numbers ---------- */}
      {summary && (
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-eyebrow text-ink-muted">Responses</p>
            <p className="mt-2 text-3xl font-semibold text-ink">
              {summary.total}
            </p>
            <p className="mt-1 text-eyebrow text-ink-muted">
              {summary.active} still active
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-eyebrow text-ink-muted">Donations</p>
            <p className="mt-2 text-3xl font-semibold text-brand">
              {summary.donated}
            </p>
            <p className="mt-1 text-eyebrow text-ink-muted">through KindRed</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-eyebrow text-ink-muted">Last donation</p>
            <p className="mt-2 text-3xl font-semibold text-ink">
              {summary.last_donation_date
                ? formatDate(summary.last_donation_date)
                : "—"}
            </p>
            <p className="mt-1 text-eyebrow text-ink-muted">
              as recorded by the care team
            </p>
          </div>
        </div>
      )}

      {/* ---------- Tabs ---------- */}
      <div className="flex gap-2 border-b border-line">
        {TABS.map((item) => (
          <button
            key={item.value}
            onClick={() => setTab(item.value)}
            className={`-mb-px border-b-2 px-4 py-2.5 text-sm hover:cursor-pointer ${
              tab == item.value
                ? "border-brand font-semibold text-brand"
                : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6 mb-5">
        <Message status={message.status} text={message.text} />
      </div>

      {/* ---------- List (or loading / error / empty) ---------- */}
      {loading && responses.length == 0 ? (
        <p className="text-ink-muted">Loading...</p>
      ) : error ? (
        <Message status="error" text={error} />
      ) : shown.length == 0 ? (
        <div className="rounded-2xl border border-line bg-white p-10 text-center text-ink-muted">
          {responses.length == 0 ? (
            <>
              You haven't responded to a request yet.{" "}
              <button
                onClick={() => navigate("/donor_requests")}
                className="text-brand underline hover:cursor-pointer"
              >
                See who needs help
              </button>
            </>
          ) : (
            "Nothing in this tab."
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {shown.map((response) => (
            <HistoryCard
              key={response.response_id}
              response={response}
              loading={sendingId == response.response_id}
              onWithdraw={() =>
                withdraw(response.response_id, response.request_id)
              }
            />
          ))}
        </div>
      )}
    </>
  );
};

export default DonorHistory;
