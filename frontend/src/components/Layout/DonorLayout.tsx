import { NavLink, Outlet, useNavigate } from "react-router";
import logo from "../../assets/icons/kindred-icon-1024.png";
import AccountFooter from "../Footer/AccountFooter.tsx";
import { getFullNameFromCookie } from "../../utils/cookies";
import { logoutApi } from "../../utils/apis/auth/logout_apis";

const NAV_ITEMS = [
  { to: "/donor_requests", label: "Requests", icon: "♡" },
  { to: "/donor_history", label: "Old requests", icon: "↺" },
  { to: "/donor_health", label: "Health page", icon: "✚" },
  { to: "/donor_profile", label: "Update profile", icon: "☺" },
];

const DonorLayout = () => {
  const navigate = useNavigate();

  const fullName = getFullNameFromCookie();
  // "Ali Reda Hijazi" → "AR"
  const initials = fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sign_out = async () => {
    await logoutApi();
    navigate("/");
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
          <span className="rounded-full bg-brand-100 px-3 py-1 text-eyebrow font-semibold text-brand">
            DONOR COMMUNITY
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-brand-100 text-eyebrow font-semibold text-brand">
            {initials}
          </span>
          <span className="text-sm font-semibold text-ink">
            {fullName}
          </span>
        </div>
      </header>

      <div className="flex flex-1">
        {/* ---------- Sidebar ---------- */}
        <aside className="w-56 shrink-0 border-r border-line bg-white px-5 py-8">
          <p className="mb-4 text-eyebrow text-ink-muted">YOUR KINDRED</p>
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                    isActive
                      ? "bg-brand-100 font-semibold text-brand"
                      : "text-ink-muted hover:bg-canvas-muted"
                  }`
                }
              >
                <span className="w-4 text-center">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 rounded-xl bg-canvas-muted p-4">
            <p className="text-brand">💧</p>
            <p className="mt-2 text-sm font-semibold text-ink">
              A little of you. A lifeline for someone else.
            </p>
            <p className="mt-2 text-eyebrow text-ink-muted">
              Keep your health details up to date so your next step is a safe
              one.
            </p>
          </div>

          <button
            onClick={sign_out}
            className="mt-8 text-sm text-ink-muted hover:text-ink hover:cursor-pointer"
          >
            ⎋ Sign out
          </button>
        </aside>

        {/* ---------- The current page ---------- */}
        <main className="flex-1 px-10 py-10">
          <Outlet />
        </main>
      </div>

      <AccountFooter className="mt-0" />
    </div>
  );
};

export default DonorLayout;
