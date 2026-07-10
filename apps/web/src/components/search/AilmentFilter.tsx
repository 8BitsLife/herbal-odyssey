type AilmentFilterProps = {
  ailments: string[];
  selected: string;
  onChange: (value: string) => void;
};

export function AilmentFilter({
  ailments,
  selected,
  onChange,
}: AilmentFilterProps) {
  return (
    <label className="filter-field">
      <span className="eyebrow">Ailment focus</span>
      <select value={selected} onChange={(event) => onChange(event.target.value)}>
        <option value="">All ailments</option>
        {ailments.map((ailment) => (
          <option key={ailment} value={ailment}>
            {ailment}
          </option>
        ))}
      </select>
    </label>
  );
}
