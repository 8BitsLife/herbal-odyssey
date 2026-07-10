type SafetyBannerProps = {
  note: string;
};

export function SafetyBanner({ note }: SafetyBannerProps) {
  return (
    <div className="safety-banner">
      <strong>Safety note:</strong> {note}
    </div>
  );
}
