import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import logo from "../../assets/icons/kindred-icon-1024.png";
import AccountFooter from "../Footer/AccountFooter.tsx";
import { getFullNameFromCookie } from "../../utils/cookies";
import { logoutApi } from "../../utils/apis/auth/logout_apis";
import { useAppDispatch } from "../../redux/store/hooks";
import { clearState } from "../../redux/store/clear_state";

const NAV_ITEMS = [
  { to: "/admin_requests", label: "Requests", icon: "▤", end: false },
  { to: "/admin_new_request", label: "New request", icon: "+", end: true },
  { to: "/admin_old_requests", label: "Old requests", icon: "▥", end: true },
  { to: "/admin_team", label: "Team", icon: "☷", end: true },
  { to: "/admin_profile", label: "Profile", icon: "☺", end: true },
];

// The 4 steps shown in the tall sidebar box
const STEPS = [
  { title: "Publish", text: "Donors with the right blood type see it." },
  { title: "Review", text: "Accept the donors who offered to help." },
  { title: "Contact", text: "Call accepted donors to plan the visit." },
  { title: "Close", text: "Mark donations, then close the request." },
];

const AdminLayout = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // the next person who signs in on this computer never sees this person's data.
  useEffect(() => {
    return () => {
      dispatch(clearState());
    };
  }, []);

  const fullName = getFullNameFromCookie();
  const initials = fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sign_out = async () => {
    await logoutApi();
    navigate("/admin_login");
  };

  // The two boxes are written once here, then shown in 2 places:
  // in the sidebar on computers, and under the page on phones.
  const messageBox = (
    <div className="rounded-xl bg-forest-800 p-4 text-white">
      <p>🛡️</p>
      <p className="mt-2 text-sm font-semibold">Every response is a person.</p>
      <p className="mt-2 text-eyebrow text-forest-100">
        Contact accepted donors quickly so they can plan their visit.
      </p>
    </div>
  );

  const stepsBox = (
    <div className="rounded-xl border border-line bg-canvas p-4">
      <p className="text-eyebrow font-semibold text-forest-700">
        THE LIFE OF A REQUEST
      </p>
      <ol className="mt-4 flex flex-col gap-4">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-forest-800 text-eyebrow font-semibold text-white">
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{step.title}</p>
              <p className="text-eyebrow text-ink-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 border-t border-line pt-4 text-eyebrow text-ink-muted">
        KindRed connects people. Medical staff always make the final decision.
      </p>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      {/* ---------- Header (wraps onto 2 lines on a narrow phone) ---------- */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-white px-4 py-3 lg:h-20 lg:px-8 lg:py-0">
        <div className="flex items-center gap-3 lg:gap-6">
          <div className="flex items-center gap-2">
            <img src={logo} alt="KindRed logo" className="size-8" />
            <span className="text-2xl text-ink">KindRed</span>
          </div>
          <span className="h-6 w-px bg-line" />
          <span className="rounded-full bg-forest-50 px-3 py-1 text-eyebrow font-semibold text-forest-700">
            CARE TEAM
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-forest-800 text-eyebrow font-semibold text-white">
            {initials}
          </span>
          <span className="text-sm font-semibold text-ink">{fullName}</span>
        </div>
      </header>

      {/* ---------- Phone menu (the sidebar links, on small screens) ---------- */}
      <nav className="flex gap-2 overflow-x-auto border-b border-line bg-white px-4 py-3 lg:hidden">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-sm ${
                isActive
                  ? "bg-forest-50 font-semibold text-forest-800"
                  : "bg-canvas-muted text-ink-muted"
              }`
            }
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
        <button
          onClick={sign_out}
          className="shrink-0 rounded-full px-3 py-1.5 text-sm text-ink-muted hover:cursor-pointer"
        >
          ⎋ Sign out
        </button>
      </nav>

      <div className="flex flex-1 flex-col lg:flex-row">
        {/* ---------- Sidebar (computers) ---------- */}
        <aside className="hidden w-56 shrink-0 flex-col border-r border-line bg-white px-5 py-8 lg:flex">
          <p className="mb-4 text-eyebrow text-ink-muted">CARE DESK</p>
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                    isActive
                      ? "bg-forest-50 font-semibold text-forest-800"
                      : "text-ink-muted hover:bg-canvas-muted"
                  }`
                }
              >
                <span className="w-4 text-center">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8">{messageBox}</div>

          <button
            onClick={sign_out}
            className="mt-8 self-start text-sm text-ink-muted hover:text-ink hover:cursor-pointer"
          >
            ⎋ Sign out
          </button>

          {/* Tall box: sticks to the screen while you scroll */}
          <div className="sticky top-8 mt-8">{stepsBox}</div>
        </aside>

        {/* ---------- The current page ---------- */}
        <main className="min-w-0 flex-1 px-4 py-6 lg:px-10 lg:py-10">
          <Outlet />
        </main>

        {/* ---------- The sidebar boxes, under the page (phones) ---------- */}
        <section className="flex flex-col gap-5 px-4 pb-8 sm:flex-row lg:hidden">
          <div className="sm:flex-1">{messageBox}</div>
          <div className="sm:flex-1">{stepsBox}</div>
        </section>
      </div>

      <AccountFooter />
    </div>
  );
};

export default AdminLayout;
