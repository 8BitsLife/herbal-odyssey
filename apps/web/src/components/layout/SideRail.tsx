import { NavLink } from "react-router-dom";
import {
  MenuIcon,
  CloseIcon,
  HomeIcon,
  LeafIcon,
  QuizIcon,
  CompassIcon,
  HerbariumIcon,
  ScanIcon,
  InfoIcon,
  PaletteIcon,
  LoginIcon,
  UserPlusIcon,
} from "@/components/ui/Icon";

const items = [
  { to: "/", Icon: HomeIcon, label: "Home", end: true },
  { to: "/garden-classic", Icon: LeafIcon, label: "Classic Garden" },
  { to: "/learn/quiz", Icon: QuizIcon, label: "Quiz Mode" },
  { to: "/learn/quests", Icon: CompassIcon, label: "Learning Quests" },
  { to: "/learn/herbarium", Icon: HerbariumIcon, label: "My Herbarium" },
  { to: "/ai-tools/identify", Icon: ScanIcon, label: "Identify Plant" },
  { to: "/themes", Icon: PaletteIcon, label: "Themes" },
  { to: "/about", Icon: InfoIcon, label: "About Project" },
];

const accountItems = [
  { to: "/login", Icon: LoginIcon, label: "Log in" },
  { to: "/signup", Icon: UserPlusIcon, label: "Sign up" },
];

type SideRailProps = {
  menuOpen: boolean;
  onMenu: () => void;
};

export function SideRail({ menuOpen, onMenu }: SideRailProps) {
  return (
    <nav className="side-rail" aria-label="Quick navigation">
      <button
        className="rail-btn rail-menu"
        onClick={onMenu}
        aria-label={menuOpen ? "Close the reading room menu" : "Open the reading room menu"}
        aria-expanded={menuOpen}
        title={menuOpen ? "Close menu" : "Menu"}
      >
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
      </button>
      {items.map(({ to, Icon, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => (isActive ? "rail-btn active" : "rail-btn")}
          aria-label={label}
          title={label}
        >
          <Icon />
        </NavLink>
      ))}

      <span className="rail-spacer" aria-hidden="true" />
      <span className="rail-divider" aria-hidden="true" />

      {accountItems.map(({ to, Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => (isActive ? "rail-btn active" : "rail-btn")}
          aria-label={label}
          title={label}
        >
          <Icon />
        </NavLink>
      ))}
    </nav>
  );
}
