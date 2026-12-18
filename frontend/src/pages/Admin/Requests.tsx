import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import AdminRequestCard from "../../components/AdminRequestCard";
import Message from "../../components/Message";
import type {
  adminRequestType,
  adminStatusFilterType,
} from "../../types/apis/requests/admin_requests";
import { getAdminRequestsApi } from "../../utils/apis/requests/get_admin_requests_apis";

const TABS: { value: adminStatusFilterType; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "fulfilled", label: "Fulfilled" },
  { value: "cancelled", label: "Cancelled" },
  { value: "", label: "All" },
];

const AdminRequests = () => {
  const navigate = useNavigate();

  const [requests, setRequests] = useState<adminRequestType[]>([]);
  const [status, setStatus] = useState<adminStatusFilterType>("open");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // Load on first visit, and again every time a tab is clicked
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const result = await getAdminRequestsApi(status);
      setLoading(false);

      if (result.status == "error") {
        if (result.unauthorized) {
          navigate("/admin_login"); // not signed in as an admin
          return;
        }
        setError(result.text || "Something went wrong");
        return;
      }

      setError("");
      setRequests(result.requests ?? []);
    };
    load();
  }, [status]);

  // Total donors waiting for an answer, across the listed requests
  const waiting = requests.reduce((sum, r) => sum + r.responses.pending, 0);

  return (
    <>
      {/* ---------- Page header ---------- */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-eyebrow font-semibold text-forest-700">
            CARE DESK / REQUESTS
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-ink">
            Requests you're managing.
          </h1>
          <p className="mt-3 text-ink-muted">
            Follow each request, review the donors who offered to help, and
            close it when it's done.
          </p>
        </div>
        <button
          onClick={() => navigate("/admin_new_request")}
          className="mt-6 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark hover:cursor-pointer"
        >
          + New request
        </button>
      </div>

      {/* ---------- "Donors waiting" notice ---------- */}
      {waiting > 0 && (
        <div className="mb-7 rounded-xl bg-warning-50 p-5 text-sm text-ink">
          <span className="font-semibold">
            {waiting} donors are waiting for an answer.
          </span>{" "}
          Open a request to accept or decline them.
        </div>
      )}

      {/* ---------- Status tabs ---------- */}
      <div className="flex gap-2 border-b border-line">
        {TABS.map((tab) => (
          <button
            key={tab.label}
            onClick={() => setStatus(tab.value)}
            className={`-mb-px border-b-2 px-4 py-2.5 text-sm hover:cursor-pointer ${
              status == tab.value
                ? "border-forest-800 font-semibold text-forest-800"
                : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="mt-6 mb-5 text-sm font-semibold text-ink">
        {loading ? "Loading..." : `${requests.length} requests`}
      </p>

      {/* ---------- Cards (or error / empty) ---------- */}
      {error ? (
        <Message status="error" text={error} />
      ) : !loading && requests.length == 0 ? (
        <div className="rounded-2xl border border-line bg-white p-10 text-center text-ink-muted">
          No requests here yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {requests.map((request) => (
            <AdminRequestCard
              key={request.id}
              request={request}
              onView={() => navigate(`/admin_requests/${request.id}`)}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default AdminRequests;
