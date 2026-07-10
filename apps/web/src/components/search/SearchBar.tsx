type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  resultCount?: number;
};

export function SearchBar({ value, onChange, resultCount }: SearchBarProps) {
  return (
    <label className="search-bar">
      <span className="eyebrow">Search plants, ailments, systems</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Try tulsi, immunity, siddha..."
      />
      {typeof resultCount === "number" ? (
        <small className="supporting-copy">{resultCount} matching plants</small>
      ) : null}
    </label>
  );
}
