type SystemFilterProps = {
  systems: string[];
  selected: string;
  onChange: (value: string) => void;
};

export function SystemFilter({
  systems,
  selected,
  onChange,
}: SystemFilterProps) {
  return (
    <label className="filter-field">
      <span className="eyebrow">AYUSH system</span>
      <select value={selected} onChange={(event) => onChange(event.target.value)}>
        <option value="">All systems</option>
        {systems.map((system) => (
          <option key={system} value={system}>
            {system}
          </option>
        ))}
      </select>
    </label>
  );
}
