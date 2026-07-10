import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthScaffold } from "@/app/routes/Auth/AuthScaffold";
import {
  MailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  GoogleIcon,
  LoginIcon,
  CheckIcon,
} from "@/components/ui/Icon";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!emailPattern.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 6) next.password = "Password must be at least 6 characters.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Mock sign-in — front-end only for this prototype.
    setDone(true);
    window.setTimeout(() => navigate("/"), 1100);
  };

  if (done) {
    return (
      <AuthScaffold
        eyebrow="Welcome back"
        title="Signed in"
        lead="Restoring your herbarium shelf and quest progress…"
        aside={asideContent}
      >
        <div className="auth-success">
          <span className="auth-success-ring">
            <CheckIcon width={26} height={26} />
          </span>
          <p>You're in. Returning you to the garden.</p>
        </div>
      </AuthScaffold>
    );
  }

  return (
    <AuthScaffold
      eyebrow="Curator access"
      title={
        <>
          Welcome back to the <em>reading room</em>
        </>
      }
      lead="Sign in to keep your saved specimens, study notes, and quest streaks in one place across devices."
      aside={asideContent}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="auth-field">
          <span className="auth-label">Email</span>
          <span className={`auth-input ${errors.email ? "has-error" : ""}`}>
            <MailIcon width={17} height={17} />
            <input
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </span>
          {errors.email && <span className="auth-error">{errors.email}</span>}
        </label>

        <label className="auth-field">
          <span className="auth-label-row">
            <span className="auth-label">Password</span>
            <button
              type="button"
              className="auth-forgot"
              onClick={() => alert("Password recovery will arrive with real accounts.")}
            >
              Forgot?
            </button>
          </span>
          <span className={`auth-input ${errors.password ? "has-error" : ""}`}>
            <LockIcon width={17} height={17} />
            <input
              type={showPw ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="auth-eye"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? <EyeOffIcon width={17} height={17} /> : <EyeIcon width={17} height={17} />}
            </button>
          </span>
          {errors.password && <span className="auth-error">{errors.password}</span>}
        </label>

        <label className="auth-check">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <span className="auth-check-box" aria-hidden="true">
            <CheckIcon width={12} height={12} />
          </span>
          Keep me signed in
        </label>

        <button type="submit" className="button auth-submit">
          <LoginIcon width={17} height={17} /> Sign in
        </button>

        <div className="auth-divider"><span>or</span></div>

        <button
          type="button"
          className="button-secondary auth-oauth"
          onClick={() => alert("Social sign-in is coming with real accounts.")}
        >
          <GoogleIcon /> Continue with Google
        </button>

        <p className="auth-switch">
          New to the garden? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </AuthScaffold>
  );
}

const asideContent = {
  tag: "Folio · Curator",
  quote:
    "Everything you press into your herbarium stays yours — notes, shelves, and the trail of quests you've walked.",
  attribution: "— The Virtual Herbal Garden",
  highlights: [
    { n: "01", text: "Your saved specimens, synced everywhere" },
    { n: "02", text: "Study notes kept beside each plant" },
    { n: "03", text: "Quest streaks and earned titles preserved" },
  ],
};
