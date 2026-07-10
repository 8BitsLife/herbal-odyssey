import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthScaffold } from "@/app/routes/Auth/AuthScaffold";
import { supabase } from "@/lib/supabase";
import {
  UserIcon,
  MailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  GoogleIcon,
  UserPlusIcon,
  CheckIcon,
} from "@/components/ui/Icon";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Cheap, readable password-strength heuristic. */
function scorePassword(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return Math.min(score, 4);
}

const strengthLabels = ["Too short", "Weak", "Fair", "Good", "Strong"];

export function SignUpPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; agree?: string }>({});
  const [authError, setAuthError] = useState("");
  const [busy, setBusy] = useState(false);
  // "session" = signed straight in; "confirm" = check-your-inbox flow
  const [done, setDone] = useState<null | "session" | "confirm">(null);
  const [gsoon, setGsoon] = useState(false);
  const gsoonTimer = useRef(0);

  const strength = useMemo(() => scorePassword(password), [password]);

  const showGsoon = () => {
    setGsoon(true);
    window.clearTimeout(gsoonTimer.current);
    gsoonTimer.current = window.setTimeout(() => setGsoon(false), 3800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Tell us what to call you.";
    if (!emailPattern.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Use at least 8 characters.";
    if (!agree) next.agree = "Please accept the terms to continue.";
    setErrors(next);
    setAuthError("");
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name.trim() },
        emailRedirectTo: window.location.origin + "/login",
      },
    });
    setBusy(false);
    if (error) {
      setAuthError(error.message);
      return;
    }
    if (data.session) {
      setDone("session");
      window.setTimeout(() => navigate("/"), 1200);
    } else {
      // Supabase sent a confirmation email — the account exists once clicked
      setDone("confirm");
    }
  };

  if (done) {
    return (
      <AuthScaffold
        eyebrow="Account created"
        title={done === "session" ? "Your shelf is ready" : "One leaf left to press"}
        lead={
          done === "session"
            ? "Setting up your personal herbarium…"
            : "We've mailed you a confirmation link."
        }
        aside={asideContent}
      >
        <div className="auth-success">
          <span className="auth-success-ring">
            <CheckIcon width={26} height={26} />
          </span>
          {done === "session" ? (
            <p>Welcome, {name.split(" ")[0] || "curator"}. Taking you to the garden.</p>
          ) : (
            <p>
              Welcome, {name.split(" ")[0] || "curator"} — check <strong>{email}</strong> and
              click the confirmation link, then <Link to="/login">sign in</Link>.
            </p>
          )}
        </div>
      </AuthScaffold>
    );
  }

  return (
    <AuthScaffold
      eyebrow="Join the collection"
      title={
        <>
          Start your own <em>herbarium</em>
        </>
      }
      lead="Create a free account to save specimens, keep study notes, and track your journey across the five AYUSH systems."
      aside={asideContent}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="auth-field">
          <span className="auth-label">Full name</span>
          <span className={`auth-input ${errors.name ? "has-error" : ""}`}>
            <UserIcon width={17} height={17} />
            <input
              type="text"
              autoComplete="name"
              placeholder="Ada Lovelace"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </span>
          {errors.name && <span className="auth-error">{errors.name}</span>}
        </label>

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
          <span className="auth-label">Password</span>
          <span className={`auth-input ${errors.password ? "has-error" : ""}`}>
            <LockIcon width={17} height={17} />
            <input
              type={showPw ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 8 characters"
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
          {password.length > 0 && (
            <span className="auth-strength" data-level={strength}>
              <span className="auth-strength-bars" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={i < strength ? "on" : ""} />
                ))}
              </span>
              <span className="auth-strength-label">{strengthLabels[strength]}</span>
            </span>
          )}
          {errors.password && <span className="auth-error">{errors.password}</span>}
        </label>

        <label className="auth-check">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <span className="auth-check-box" aria-hidden="true">
            <CheckIcon width={12} height={12} />
          </span>
          I agree to the educational terms &amp; privacy note
        </label>
        {errors.agree && <span className="auth-error auth-error-block">{errors.agree}</span>}

        {authError && <span className="auth-error auth-error-block">{authError}</span>}

        <button type="submit" className="button auth-submit" disabled={busy}>
          <UserPlusIcon width={17} height={17} /> {busy ? "Creating account…" : "Create account"}
        </button>

        <div className="auth-divider"><span>or</span></div>

        <button
          type="button"
          className="button-secondary auth-oauth"
          onClick={showGsoon}
          aria-describedby="gsoon-signup"
        >
          <GoogleIcon /> Sign up with Google
        </button>
        {gsoon && (
          <span className="gsoon" id="gsoon-signup" role="status">
            🌱 Coming your way soon — Google sign-up is still being planted.
          </span>
        )}

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </AuthScaffold>
  );
}

const asideContent = {
  tag: "Folio · New leaf",
  quote:
    "A herbarium is a personal record of the plants you've met. Start pressing yours — one specimen at a time.",
  attribution: "— The Virtual Herbal Garden",
  highlights: [
    { n: "01", text: "Free, and always open to guests too" },
    { n: "02", text: "Save any of 25+ documented specimens" },
    { n: "03", text: "Earn titles as you complete learning quests" },
  ],
};
