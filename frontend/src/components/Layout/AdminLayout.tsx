import { NavLink, Outlet, useNavigate } from "react-router";
import logo from "../../assets/icons/kindred-icon-1024.png";
import AccountFooter from "../Footer/AccountFooter.tsx";
import { getFullNameFromCookie } from "../../utils/cookies";
import { logoutApi } from "../../utils/apis/auth/logout_apis";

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

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      {/* ---------- Header ---------- */}
      <header className="flex h-20 items-center justify-between border-b border-line bg-white px-8">
        <div className="flex items-center gap-6">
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

      <div className="flex flex-1">
        {/* ---------- Sidebar ---------- */}
        <aside className="flex w-56 shrink-0 flex-col border-r border-line bg-white px-5 py-8">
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

          <div className="mt-8 rounded-xl bg-forest-800 p-4 text-white">
            <p>🛡️</p>
            <p className="mt-2 text-sm font-semibold">
              Every response is a person.
            </p>
            <p className="mt-2 text-eyebrow text-forest-100">
              Contact accepted donors quickly so they can plan their visit.
            </p>
          </div>

          <button
            onClick={sign_out}
            className="mt-8 self-start text-sm text-ink-muted hover:text-ink hover:cursor-pointer"
          >
            ⎋ Sign out
          </button>

          {/* ---------- Tall box: sticks to the screen while you scroll ---------- */}
          <div className="sticky top-8 mt-8 rounded-xl border border-line bg-canvas p-4">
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
                    <p className="text-sm font-semibold text-ink">
                      {step.title}
                    </p>
                    <p className="text-eyebrow text-ink-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-line pt-4 text-eyebrow text-ink-muted">
              KindRed connects people. Medical staff always make the final
              decision.
            </p>
          </div>
        </aside>

        {/* ---------- The current page ---------- */}
        <main className="flex-1 px-10 py-10">
          <Outlet />
        </main>
      </div>

      <AccountFooter />
    </div>
  );
};

export default AdminLayout;
