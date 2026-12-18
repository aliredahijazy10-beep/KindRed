import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Badge from "../../components/Badge";
import Label from "../../components/Label";
import Message from "../../components/Message";
import Select from "../../components/Select";
import TextField from "../../components/TextField";
import type { adminRequestType } from "../../types/apis/requests/admin_requests";
import { getAdminRequestsApi } from "../../utils/apis/requests/get_admin_requests_apis";
import { getMyAdminApi } from "../../utils/apis/admins/get_my_admin_apis";
import { BLOOD_TYPE_LABELS, formatDate } from "../../utils/labels";

const PAGE_SIZE = 6; // rows per page

// "fulfilled" = Completed, "cancelled" or "expired" = Closed
const STATUS_OPTIONS = [
  { value: "", label: "Completed & closed" },
  { value: "fulfilled", label: "Completed" },
  { value: "closed", label: "Closed" },
];

const labelClassName = "text-eyebrow font-semibold text-ink";
const inputClassName =
  "text-eyebrow h-9 bg-white mt-2 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2";

// "2026-03-14T..." → "Mar 2026"
const formatMonth = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });

const AdminOldRequests = () => {
  const navigate = useNavigate();

  const [archived, setArchived] = useState<adminRequestType[]>([]);
  const [adminName, setAdminName] = useState<string>("");
  const [organization, setOrganization] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // filters
  const [search, setSearch] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    const load = async () => {
      // both calls run at the same time
      const [requestsResult, adminResult] = await Promise.all([
        getAdminRequestsApi(""), // "" = every status
        getMyAdminApi(),
      ]);
      setLoading(false);

      if (requestsResult.status == "error") {
        if (requestsResult.unauthorized) {
          navigate("/admin_login");
          return;
        }
        setError(requestsResult.text || "Something went wrong");
        return;
      }

      // keep only the requests that are no longer open, newest closed first
      const old = (requestsResult.requests ?? [])
        .filter((r) => r.status != "open")
        .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
      setArchived(old);

      if (adminResult.admin) {
        setAdminName(adminResult.admin.full_name);
        setOrganization(adminResult.admin.organization);
      }
    };
    load();
  }, []);

  // go back to page 1 whenever a filter changes
  useEffect(() => {
    setPage(1);
  }, [search, status, city, year]);

  // ---------- numbers for the 4 cards (always the whole archive) ----------
  const completedCount = archived.filter((r) => r.status == "fulfilled").length;
  const closedCount = archived.length - completedCount;
  const unitsRecorded = archived.reduce(
    (sum, r) => sum + r.responses.donated,
    0,
  );

  // e.g. "Jan 2026 – Oct 2026" (oldest – newest), or one month if they're the same
  let period = "Nothing archived yet";
  if (archived.length > 0) {
    const oldest = formatMonth(archived[archived.length - 1]!.updated_at);
    const newest = formatMonth(archived[0]!.updated_at);
    period = oldest == newest ? newest : `${oldest} – ${newest}`;
  }

  // ---------- options for the City and Period dropdowns ----------
  const cities = [...new Set(archived.map((r) => r.city))].sort();
  const cityOptions = [
    { value: "", label: "All cities" },
    ...cities.map((c) => ({ value: c, label: c })),
  ];
  const years = [...new Set(archived.map((r) => r.updated_at.slice(0, 4)))];
  const yearOptions = [
    { value: "", label: "All years" },
    ...years.map((y) => ({ value: y, label: y })),
  ];

  // ---------- apply the filters ----------
  const text = search.trim().toLowerCase();
  const filtered = archived.filter((r) => {
    const matchesSearch =
      text == "" ||
      r.patient_name.toLowerCase().includes(text) ||
      `rq-${r.id}`.includes(text);
    const matchesStatus =
      status == "" ||
      (status == "fulfilled" && r.status == "fulfilled") ||
      (status == "closed" && r.status != "fulfilled");
    const matchesCity = city == "" || r.city == city;
    const matchesYear = year == "" || r.updated_at.startsWith(year);
    return matchesSearch && matchesStatus && matchesCity && matchesYear;
  });

  // ---------- pages ----------
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const firstIndex = (page - 1) * PAGE_SIZE;
  const rows = filtered.slice(firstIndex, firstIndex + PAGE_SIZE);

  if (loading) {
    return <p className="text-ink-muted">Loading...</p>;
  }

  return (
    <>
      {/* ---------- Page header ---------- */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-eyebrow font-semibold text-forest-700">
            CARE DESK / OLD REQUESTS
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-ink">
            A record of care.
          </h1>
          <p className="mt-3 text-ink-muted">
            Explore completed and closed requests, with their original details
            and donor responses.
          </p>
        </div>
        <button
          onClick={() => navigate("/admin_requests")}
          className="mt-6 rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-canvas-muted hover:cursor-pointer"
        >
          → Current requests
        </button>
      </div>

      {/* ---------- 4 summary cards ---------- */}
      <div className="mb-7 grid grid-cols-2 gap-5 lg:grid-cols-4">
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="text-sm text-ink-muted">Archived requests</p>
          <p className="mt-3 text-3xl font-semibold text-ink">
            {archived.length}
          </p>
          <p className="mt-3 text-eyebrow text-ink-muted">{period}</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="text-sm text-ink-muted">Completed</p>
          <p className="mt-3 text-3xl font-semibold text-ink">
            {completedCount}
          </p>
          <p className="mt-3 text-eyebrow text-ink-muted">
            Donation needs fulfilled
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="text-sm text-ink-muted">Closed</p>
          <p className="mt-3 text-3xl font-semibold text-ink">{closedCount}</p>
          <p className="mt-3 text-eyebrow text-ink-muted">
            No longer accepting responses
          </p>
        </div>
        <div className="rounded-2xl bg-brand-100 p-5">
          <p className="text-sm text-brand">Units recorded</p>
          <p className="mt-3 text-3xl font-semibold text-brand">
            {unitsRecorded}
          </p>
          <p className="mt-3 text-eyebrow text-ink-muted">
            Across completed and closed requests
          </p>
        </div>
      </div>

      {/* ---------- The archive ---------- */}
      <section className="rounded-2xl border border-line bg-white p-5 sm:p-7">
        <h2 className="text-xl font-semibold text-ink">Request archive</h2>
        <p className="mt-2 text-sm text-ink-muted">
          Historical records are kept for continuity and follow-up, not shown to
          new donors.
        </p>

        {/* filters */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col">
            <Label text="Search" className={labelClassName} />
            <TextField
              value={search}
              setText={setSearch}
              placeholder="Patient or reference"
              className={inputClassName}
            />
          </div>
          <div className="flex flex-col">
            <Label text="Status" className={labelClassName} />
            <Select
              value={status}
              options={STATUS_OPTIONS}
              setValue={setStatus}
              className="mt-2"
            />
          </div>
          <div className="flex flex-col">
            <Label text="City" className={labelClassName} />
            <Select
              value={city}
              options={cityOptions}
              setValue={setCity}
              className="mt-2"
            />
          </div>
          <div className="flex flex-col">
            <Label text="Period" className={labelClassName} />
            <Select
              value={year}
              options={yearOptions}
              setValue={setYear}
              className="mt-2"
            />
          </div>
        </div>

        <div className="mt-6 mb-4 flex items-center justify-between text-eyebrow text-ink-muted">
          <p>{filtered.length} archived requests</p>
          <p>Sort: Most recently closed ↓</p>
        </div>

        {error ? (
          <Message status="error" text={error} />
        ) : filtered.length == 0 ? (
          <div className="rounded-xl border border-line p-10 text-center text-ink-muted">
            No old requests match these filters.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-canvas-muted text-eyebrow text-ink-muted">
                <tr>
                  <th className="px-4 py-3 font-normal">REQUEST / PATIENT</th>
                  <th className="px-4 py-3 font-normal">HOSPITAL / BLOOD</th>
                  <th className="px-4 py-3 font-normal">UNITS / RESPONSES</th>
                  <th className="px-4 py-3 font-normal">STATUS</th>
                  <th className="px-4 py-3 font-normal">CLOSED / CREATED</th>
                  <th className="px-4 py-3 font-normal">CREATED BY</th>
                  <th className="px-4 py-3 font-normal">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-brand">
                        RQ-{r.id} ↗
                      </p>
                      <p className="text-eyebrow text-ink-muted">
                        {r.patient_name}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-ink">
                        {r.hospital_name}
                      </p>
                      <p className="text-eyebrow text-ink-muted">
                        {r.city} · {BLOOD_TYPE_LABELS[r.blood_type]}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-ink">
                        {r.responses.donated} / {r.units_needed} units
                      </p>
                      <p className="text-eyebrow text-ink-muted">
                        {r.responses.total} responses
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      {r.status == "fulfilled" ? (
                        <Badge text="Completed" tone="green" />
                      ) : (
                        <Badge
                          text={r.status == "expired" ? "Expired" : "Closed"}
                          tone="gray"
                        />
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-ink">
                        {formatDate(r.updated_at)}
                      </p>
                      <p className="text-eyebrow text-ink-muted">
                        Created {formatDate(r.created_at)}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-ink">
                        {adminName}
                      </p>
                      <p className="text-eyebrow text-ink-muted">
                        {organization}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => navigate(`/admin_requests/${r.id}`)}
                        className="text-sm font-semibold text-brand hover:underline hover:cursor-pointer"
                      >
                        View →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* pages */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-eyebrow text-ink-muted">
            Showing {filtered.length == 0 ? 0 : firstIndex + 1}–
            {firstIndex + rows.length} of {filtered.length} records
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page == 1}
              className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:cursor-pointer disabled:cursor-default disabled:opacity-40"
            >
              Previous
            </button>
            <span className="rounded-lg bg-brand-100 px-3.5 py-2 text-sm font-semibold text-brand">
              {page}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page == pageCount}
              className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:cursor-pointer disabled:cursor-default disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>

        <p className="mt-6 text-eyebrow text-ink-muted">
          Units show donated / needed at closure. Open a request to review the
          complete patient, urgency, deadline and donor response record.
        </p>
      </section>

      {/* ---------- Note at the bottom ---------- */}
      <div className="mt-7 rounded-xl bg-sage p-5">
        <p className="text-sm font-semibold text-ink">
          🛡️ Completed and closed mean different things.
        </p>
        <p className="mt-1 text-eyebrow text-ink-muted">
          Completed means the donation need was fulfilled. Closed means the
          request stopped accepting responses, for example if the hospital's
          need changed.
        </p>
      </div>
    </>
  );
};

export default AdminOldRequests;
