type ActionCardProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function ActionCard({
  eyebrow,
  title,
  description,
}: ActionCardProps) {
  return (
    <section className="card">
      <p className="eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <p className="supporting-copy">{description}</p>
    </section>
  );
}
