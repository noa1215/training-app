import { Link, NavLink } from "react-router-dom";
import AIWorkoutLauncher from "/src/components/workouts/AIWorkoutLauncher.jsx";

import useLogout from "../hooks/useLogout";
import useCurrentUser from "../hooks/useCurrentUser";
import useUnreadCount from "../hooks/useUnreadCount";

import { initials, roleLabel } from "../utils/user";

export default function Sidebar() {
  const user = useCurrentUser();
  const unread = useUnreadCount();
  const logout = useLogout();

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "flex items-center gap-3 px-3 py-2.5 rounded bg-primary-container text-on-primary-container font-label text-label-lg whitespace-nowrap"
      : "flex items-center gap-3 px-3 py-2.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change whitespace-nowrap";

  return (
    <div className="app-sidebar-slot">
      <style>{`
      @media (min-width: 1024px) {
        .app-sidebar-slot {
          width: 16rem !important;
          flex-shrink: 0 !important;
        }
        .app-sidebar-slot .app-sidebar {
          position: fixed !important;
          top: 0 !important;
          bottom: 0 !important;
          inset-inline-start: 0 !important;
          width: 16rem !important;
          height: 100vh !important;
          height: 100dvh !important;
          min-height: 0 !important;
          overflow-y: auto !important;
          box-sizing: border-box !important;
        }
      }
    `}</style>
      <aside className="app-sidebar lg:w-64 shrink-0 bg-surface-container-low border-b lg:border-b-0 lg:border-l border-outline-variant p-gutter-md lg:p-gutter-lg flex flex-col justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-lg">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <Link
              className="inline-flex items-center gap-2.5"
              dir="ltr"
              to="/dashboard"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M9 7H6C4.89543 7 4 7.89543 4 9V13.5C4 14.3284 3.32843 15 2.5 15H2V17H2.5C3.32843 17 4 17.6716 4 18.5V23C4 24.1046 4.89543 25 6 25H9"
                  stroke="#D4F828"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                />
                <path
                  d="M23 7H26C27.1046 7 28 7.89543 28 9V13.5C28 14.3284 28.6716 15 29.5 15H30V17H29.5C28.6716 17 28 17.6716 28 18.5V23C28 24.1046 27.1046 25 26 25H23"
                  stroke="#D4F828"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                />
                <path
                  d="M10 16H22"
                  stroke="#D4F828"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                />
                <rect
                  x="10"
                  y="11"
                  width="3"
                  height="10"
                  rx="1"
                  fill="#D4F828"
                />
                <rect
                  x="19"
                  y="11"
                  width="3"
                  height="10"
                  rx="1"
                  fill="#D4F828"
                />
              </svg>

              <span className="font-headline text-headline-sm text-on-surface tracking-tight">
                gymfit
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav
            aria-label="ניווט ראשי"
            className="flex lg:flex-col gap-1 overflow-x-auto"
          >
            <NavLink className={navLinkClass} to="/dashboard">
              <span className="material-symbols-outlined text-title-md">
                dashboard
              </span>
              <span>דשבורד ראשי</span>
            </NavLink>

            <NavLink className={navLinkClass} to="/workouts">
              <span className="material-symbols-outlined text-title-md">
                fitness_center
              </span>
              <span>האימונים שלי</span>
            </NavLink>

            {/* AI Workout */}
            <div className="flex items-center gap-3 px-3 py-2.5">
              <AIWorkoutLauncher />
              <span className="font-label text-label-lg text-on-surface">
                אימון עם AI
              </span>
            </div>

            {/* Chat */}
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "flex items-center justify-between gap-3 px-3 py-2.5 rounded bg-primary-container text-on-primary-container font-label text-label-lg whitespace-nowrap"
                  : "flex items-center justify-between gap-3 px-3 py-2.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change whitespace-nowrap"
              }
              to="/chat"
            >
              <span className="flex items-center gap-3">
                <span className="material-symbols-outlined text-title-md">
                  chat
                </span>

                <span>
                  {user?.role === "trainer"
                    ? "צ'אט עם המתאמנות"
                    : "צ'אט עם המאמנת"}
                </span>
              </span>

              {unread > 0 && (
                <span
                  className="inline-flex items-center justify-center min-w-[20px] h-[20px] px-1.5 rounded-full bg-primary text-on-primary font-mono text-label-sm tabular-nums"
                  aria-label="הודעות חדשות"
                >
                  {unread > 99 ? "99+" : unread}
                </span>
              )}
            </NavLink>

            {/* Trainer Portal */}
            {user?.role === "trainer" && (
              <NavLink className={navLinkClass} to="/trainer-admin">
                <span className="material-symbols-outlined text-title-md">
                  admin_panel_settings
                </span>
                <span>פורטל מאמנת</span>
              </NavLink>
            )}
          </nav>
        </div>

        {/* User Profile + Logout */}
        <div className="hidden lg:flex items-center justify-between pt-gutter-md border-t border-outline-variant">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center font-headline text-label-lg text-primary">
              {initials(user?.fullName)}
            </div>

            <div className="flex flex-col">
              <span className="font-label text-label-lg text-on-surface">
                {user?.fullName || "משתמש"}
              </span>

              <span className="text-label-sm text-on-surface-variant">
                {roleLabel(user?.role)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            aria-label="התנתקות"
            className="p-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-title-md">
              logout
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
