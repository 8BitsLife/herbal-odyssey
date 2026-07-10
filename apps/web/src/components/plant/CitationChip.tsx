type CitationChipProps = {
  label: string;
};

export function CitationChip({ label }: CitationChipProps) {
  return <span className="citation-chip">{label}</span>;
}
