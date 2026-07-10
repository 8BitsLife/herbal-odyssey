import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { displayName, signOut, useAuth } from "@/store/auth";
import {
  HomeIcon,
  SearchIcon,
  CompareIcon,
  CubeIcon,
  SparkleIcon,
  LoginIcon,
  UserPlusIcon,
} from "@/components/ui/Icon";

const links = [
  { to: "/", label: "Home", Icon: HomeIcon },
  { to: "/search", label: "Search", Icon: SearchIcon },
  { to: "/compare", label: "Compare", Icon: CompareIcon },
  // Standalone immersive garden served as a static page outside the SPA.
  { to: "/garden/index.html", label: "3D Garden", Icon: CubeIcon, external: true },
  { to: "/ai-tools/ask-vaidya", label: "Ask Vaidya", Icon: SparkleIcon },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <NavLink className="brand" to="/">
        <img className="brand-logo" src="/logo.png" alt="Virtual Herbal Garden logo" />
        <span className="brand-name">
          Virtual <em>Herbal</em> Garden
        </span>
        <span className="brand-tag">Balance · Heal · Thrive</span>
      </NavLink>

      <nav className="top-nav" aria-label="Primary">
        {links.map(({ to, label, Icon, external }) =>
          external ? (
            <a key={to} href={to} className="nav-link">
              <Icon />
              {label}
            </a>
          ) : (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              <Icon />
              {label}
            </NavLink>
          ),
        )}
      </nav>

      <div className="header-auth">
        {user ? (
          <>
            <span className="header-user" title={user.email}>
              <span className="header-user-badge" aria-hidden="true">
                {displayName(user).charAt(0).toUpperCase()}
              </span>
              {displayName(user)}
            </span>
            <button type="button" className="header-login" onClick={() => signOut()}>
              <LoginIcon width={16} height={16} />
              Sign out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="header-login">
              <LoginIcon width={16} height={16} />
              Log in
            </NavLink>
            <NavLink to="/signup" className="header-signup">
              <UserPlusIcon width={16} height={16} />
              Sign up
            </NavLink>
          </>
        )}
      </div>

      {/* golden vine — fills along the capsule as you read down the page */}
      <span className="header-vine" style={{ width: `${progress}%` }} aria-hidden="true" />
    </header>
  );
}
