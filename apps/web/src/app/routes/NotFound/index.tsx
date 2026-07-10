import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="card">
      <p className="eyebrow">Lost in the garden</p>
      <h1 className="section-title">That page does not exist yet</h1>
      <p className="section-lead">
        The route you asked for is outside the current frontend map.
      </p>
      <Link className="button" to="/">
        Return home
      </Link>
    </section>
  );
}
