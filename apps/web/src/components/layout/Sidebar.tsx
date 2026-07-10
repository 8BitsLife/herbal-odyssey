import { NavLink } from "react-router-dom";
import {
  SparkleIcon,
  LeafIcon,
  QuizIcon,
  CompassIcon,
  HerbariumIcon,
  ScanIcon,
  InfoIcon,
  SproutIcon,
  PaletteIcon,
  LoginIcon,
  UserPlusIcon,
} from "@/components/ui/Icon";

const sections = [
  { to: "/garden-classic", label: "Classic Garden", Icon: LeafIcon },
  { to: "/learn/quiz", label: "Quiz Mode", Icon: QuizIcon },
  { to: "/learn/quests", label: "Learning Quests", Icon: CompassIcon },
  { to: "/learn/herbarium", label: "My Herbarium", Icon: HerbariumIcon },
  { to: "/ai-tools/identify", label: "Identify Plant", Icon: ScanIcon },
  { to: "/themes", label: "Themes", Icon: PaletteIcon },
  { to: "/about", label: "About Project", Icon: InfoIcon },
];

const accountSections = [
  { to: "/login", label: "Log in", Icon: LoginIcon },
  { to: "/signup", label: "Sign up", Icon: UserPlusIcon },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <p className="eyebrow">
          <LeafIcon width={14} height={14} /> The reading room
          <SparkleIcon width={14} height={14} style={{ marginLeft: "auto" }} />
        </p>
        <h2>
          Start from curiosity, <br />
          <span className="accent">not menus.</span>
        </h2>
        <div className="rule" />
      </div>

      <div className="sidebar-links">
        {sections.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? "sidebar-link sidebar-link-active" : "sidebar-link"
            }
          >
            <span className="icon-badge">
              <Icon width={18} height={18} />
            </span>
            {label}
          </NavLink>
        ))}
      </div>

      <div className="sidebar-account">
        <p className="eyebrow eyebrow--sage">Account · optional</p>
        <div className="sidebar-links">
          {accountSections.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? "sidebar-link sidebar-link-active" : "sidebar-link"
              }
            >
              <span className="icon-badge">
                <Icon width={18} height={18} />
              </span>
              {label}
            </NavLink>
          ))}
        </div>
      </div>

      <div className="journey-card">
        <div className="journey-head">
          <SproutIcon className="leaf-glyph" width={22} height={22} />
          <p>
            Your herbal journey starts here.{" "}
            <span className="journey-cta">Explore. Learn. Heal.</span>
          </p>
        </div>
      </div>
    </aside>
  );
}
