import { PageHeader } from "@/components/ui/PageHeader";
import { PaletteIcon, CheckIcon } from "@/components/ui/Icon";
import { THEMES, useTheme } from "@/store/theme";

const themeDescriptions: Record<string, string> = {
  herbarium: "Forest ink, parchment, and turmeric gold — the garden deep in the night.",
  "golden-hour": "Sunset cream, olive ink, and honeyed amber — the garden at dusk.",
  "rain-forest": "Green-black canopy, misty depth, and vivid wet-leaf emerald — the garden mid-monsoon.",
  "first-snow": "Slate blue-black, snowfall haze, and frost-blue light — the garden under winter dusk.",
  "autumn": "Ember ground, sunset amber, and burnt-maple orange — the garden at the turn of the year, leaves falling.",
};

export function ThemesPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Appearance"
        title="Themes"
        description="Choose how the garden looks. Your pick is remembered on this device and applies across the whole site."
      />

      <section className="themes-grid">
        {THEMES.map((t) => {
          const active = theme === t.id;
          return (
            <button
              key={t.id}
              className={`theme-card theme-card--pick ${active ? "is-active" : ""}`}
              onClick={() => setTheme(t.id)}
              aria-pressed={active}
            >
              <div className="theme-swatches" aria-hidden="true">
                {t.colors.map((c) => (
                  <span key={c} style={{ background: c }} />
                ))}
              </div>
              <div className="theme-card-body">
                <h3>{t.name}</h3>
                <p>{themeDescriptions[t.id]}</p>
              </div>
              <span className={`theme-badge ${active ? "" : "theme-badge--ghost"}`}>
                {active ? (
                  <>
                    <CheckIcon width={12} height={12} /> Active
                  </>
                ) : (
                  t.note
                )}
              </span>
            </button>
          );
        })}

        {/* placeholder slot for the next palette */}
        <article className="theme-card theme-card--empty" aria-hidden="true">
          <div className="theme-swatches theme-swatches--muted">
            <span /><span /><span /><span />
          </div>
          <div className="theme-card-body">
            <h3>Coming soon</h3>
            <p>A new palette is being pressed.</p>
          </div>
        </article>
      </section>

      <section className="themes-note">
        <span className="themes-note-ico">
          <PaletteIcon width={20} height={20} />
        </span>
        <div>
          <h3>Five ways to read the garden</h3>
          <p className="supporting-copy" style={{ margin: 0 }}>
            Midnight Grove is the study after dark, Golden Hour is the garden at sunset,
            Rain Forest is the canopy mid-monsoon, First Snow is the forest under winter dusk,
            and Autumn Ember is the turn of the year. Switch any time — every page, from the
            hero to Ask Vaidya, follows along.
          </p>
        </div>
      </section>
    </div>
  );
}
