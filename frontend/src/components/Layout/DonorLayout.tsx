import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import logo from "../../assets/icons/kindred-icon-1024.png";
import AccountFooter from "../Footer/AccountFooter.tsx";
import { getFullNameFromCookie } from "../../utils/cookies";
import { logoutApi } from "../../utils/apis/auth/logout_apis";
import { useAppDispatch } from "../../redux/store/hooks";
import { clearState } from "../../redux/store/clear_state";

const NAV_ITEMS = [
  { to: "/donor_requests", label: "Requests", icon: "♡" },
  { to: "/donor_history", label: "Old requests", icon: "↺" },
  { to: "/donor_health", label: "Health page", icon: "✚" },
  { to: "/donor_profile", label: "Update profile", icon: "☺" },
];

// The 4 steps shown in the tall sidebar box
const STEPS = [
  {
    title: "Keep your health page current",
    text: "The care team uses it to keep you safe.",
  },
  { title: "Offer to help", text: 'Tap "I can help" on a matching request.' },
  { title: "Wait for the care team", text: "They confirm you and call you." },
  { title: "Donate", text: "Your visit is recorded in your history." },
];

const DonorLayout = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // the next person who signs in on this computer never sees this person's data.
  useEffect(() => {
    return () => {
      dispatch(clearState());
    };
  }, []);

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

  // The two boxes are written once here, then shown in 2 places:
  // in the sidebar on computers, and under the page on phones.
  const messageBox = (
    <div className="rounded-xl bg-canvas-muted p-4">
      <p className="text-brand">💧</p>
      <p className="mt-2 text-sm font-semibold text-ink">
        A little of you. A lifeline for someone else.
      </p>
      <p className="mt-2 text-eyebrow text-ink-muted">
        Keep your health details up to date so your next step is a safe one.
      </p>
    </div>
  );

  const stepsBox = (
    <div className="rounded-xl border border-line bg-canvas p-4">
      <p className="text-eyebrow font-semibold text-forest-700">
        HOW GIVING WORKS
      </p>
      <ol className="mt-4 flex flex-col gap-4">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-eyebrow font-semibold text-white">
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
          <span className="rounded-full bg-brand-100 px-3 py-1 text-eyebrow font-semibold text-brand">
            DONOR COMMUNITY
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-brand-100 text-eyebrow font-semibold text-brand">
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
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-sm ${
                isActive
                  ? "bg-brand-100 font-semibold text-brand"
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

      <AccountFooter className="mt-0" />
    </div>
  );
};

export default DonorLayout;
