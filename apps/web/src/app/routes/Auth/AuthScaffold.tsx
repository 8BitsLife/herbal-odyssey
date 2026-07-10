import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { LeafIcon, SparkleIcon } from "@/components/ui/Icon";

type Highlight = { n: string; text: string };

type AuthScaffoldProps = {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  aside: {
    tag: string;
    quote: string;
    attribution: string;
    highlights: Highlight[];
  };
  children: ReactNode;
};

/* The shared "specimen sheet" chrome for the login & signup pages —
   a parchment-labelled aside beside the working form. */
export function AuthScaffold({ eyebrow, title, lead, aside, children }: AuthScaffoldProps) {
  return (
    <div className="auth-page">
      <section className="auth-shell">
        {/* ---- narrative aside ---- */}
        <aside className="auth-aside" aria-hidden="false">
          <div className="auth-aside-top">
            <span className="auth-crest">
              <LeafIcon width={18} height={18} />
            </span>
            <span className="auth-aside-tag">{aside.tag}</span>
          </div>

          <blockquote className="auth-quote">
            <SparkleIcon width={16} height={16} />
            <p>{aside.quote}</p>
            <cite>{aside.attribution}</cite>
          </blockquote>

          <ul className="auth-highlights">
            {aside.highlights.map((h) => (
              <li key={h.n}>
                <span className="ah-n">{h.n}</span>
                <span>{h.text}</span>
              </li>
            ))}
          </ul>

          <p className="auth-aside-foot">
            Optional for now — the garden stays fully open to guests.
          </p>
        </aside>

        {/* ---- the form column ---- */}
        <div className="auth-form-col">
          <Link className="auth-back" to="/">
            ← Back to the garden
          </Link>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="auth-title">{title}</h1>
          <p className="auth-lead">{lead}</p>
          {children}
        </div>
      </section>
    </div>
  );
}
