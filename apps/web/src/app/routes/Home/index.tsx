import type React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlantCard } from "@/components/plant/PlantCard";
import { getFeaturedPlants } from "@/features/plants/store";
import { getPlants } from "@/features/plants/api";
import { ailmentComparisons } from "@/features/compareSystems/data";
import {
  ArrowRightIcon,
  SearchIcon,
  CompareIcon,
  LeafIcon,
  PaletteIcon,
  SparkleIcon,
} from "@/components/ui/Icon";
import { useReveal } from "@/lib/useReveal";
import { THEMES, useTheme } from "@/store/theme";

const featuredPlants = getFeaturedPlants();
const allPlants = getPlants();
const specimenCount = allPlants.length;
const symptomCount = new Set(allPlants.flatMap((p) => p.ailments)).size;

const systems = [
  { n: "01", name: "Ayurveda", gloss: "Dosha balance" },
  { n: "02", name: "Yoga", gloss: "Breath & movement" },
  { n: "03", name: "Unani", gloss: "Humoral theory" },
  { n: "04", name: "Siddha", gloss: "Tamil tradition" },
  { n: "05", name: "Homeopathy", gloss: "Like cures like" },
];

const systemOrder = ["Ayurveda", "Yoga", "Unani", "Siddha", "Homeopathy"] as const;

const featuredComparison = ailmentComparisons[0];

const concerns = [
  {
    n: "A.01",
    ailment: "Cough",
    title: "Respiratory comfort",
    body: "Tulsi, Amla and cross-system remedies for cough, cold, and congestion.",
  },
  {
    n: "A.02",
    ailment: "Stress",
    title: "Stress & sleep",
    body: "Adaptogens like Ashwagandha and Brahmi for calm, stamina, and rest.",
  },
  {
    n: "A.03",
    ailment: "Skin irritation",
    title: "Skin & purification",
    body: "Neem-led approaches to cleansing, blemishes, and topical care.",
  },
];

const askQuestions = [
  "What helps with a stubborn cough?",
  "Is Neem safe to use every day?",
  "How do I take Ashwagandha?",
  "Which plants support memory?",
  "How does Unani differ from Ayurveda?",
];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Counts up on mount; lands on the exact value even if frames never run. */
function CountUp({ to, duration = 900 }: { to: number; duration?: number }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const settle = setTimeout(() => setValue(to), duration + 150);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
  }, [to, duration]);
  return <>{value}</>;
}

/* Cycles real Vaidya questions, typed letter by letter. */
function useTypewriter(lines: readonly string[]) {
  const [text, setText] = useState(lines[0]);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let li = 0;
    let chars = 0;
    let deleting = false;
    let timer: number;
    const step = () => {
      const line = lines[li];
      if (!deleting) {
        chars++;
        if (chars >= line.length) {
          deleting = true;
          timer = window.setTimeout(step, 2100);
          setText(line);
          return;
        }
      } else {
        chars -= 2;
        if (chars <= 0) {
          chars = 0;
          deleting = false;
          li = (li + 1) % lines.length;
        }
      }
      setText(lines[li].slice(0, Math.max(0, chars)));
      timer = window.setTimeout(step, deleting ? 24 : 46);
    };
    timer = window.setTimeout(step, 900);
    return () => clearTimeout(timer);
  }, [lines]);
  return text;
}

function Fleuron() {
  return (
    <div className="fleuron" aria-hidden="true">
      <LeafIcon width={13} height={13} />
    </div>
  );
}

export function HomePage() {
  useReveal();
  const typed = useTypewriter(askQuestions);
  const { theme, setTheme } = useTheme();

  return (
    <div className="page-stack">
      {/* ---------- Hero: text set into the garden photograph ---------- */}
      <section className="hero-cine full-bleed io-reveal">
        <div className="snow" aria-hidden="true" />
        <div className="hero-cine-inner">
          <p className="mono-label">A digital herbarium for AYUSH</p>
          <h1>
            <span className="hl" style={{ "--hl": "0.05s" } as React.CSSProperties}>
              Every healing plant,
            </span>{" "}
            <em className="hl" style={{ "--hl": "0.22s" } as React.CSSProperties}>
              pressed into one&nbsp;catalogue.
            </em>
          </h1>
          <p className="hero-lead">
            Browse medicinal plants across Ayurveda, Yoga, Unani, Siddha, and
            Homeopathy — each with its botanical name, traditional
            preparations, and how five systems read the very same remedy.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/search">
              <SearchIcon /> Browse specimens
            </Link>
            <Link className="button-secondary" to="/compare">
              <CompareIcon /> Compare traditions
            </Link>
          </div>

          <Link className="hero-ask" to="/ai-tools/ask-vaidya">
            <SparkleIcon width={14} height={14} />
            <span className="q">{typed}</span>
            <span className="caret" aria-hidden="true" />
            <span aria-hidden="true">→ ask Vaidya</span>
          </Link>

          <div className="hero-stats">
            <div>
              <span className="hs-ico">
                <LeafIcon width={19} height={19} />
              </span>
              <span>
                <strong>
                  <CountUp to={specimenCount} />
                </strong>
                <span>Medicinal plants</span>
              </span>
            </div>
            <div>
              <span className="hs-ico">
                <CompareIcon width={19} height={19} />
              </span>
              <span>
                <strong>
                  <CountUp to={5} duration={600} />
                </strong>
                <span>Healing systems</span>
              </span>
            </div>
            <div>
              <span className="hs-ico">
                <SparkleIcon width={19} height={19} />
              </span>
              <span>
                <strong>
                  <CountUp to={symptomCount} duration={1100} />
                </strong>
                <span>Symptoms indexed</span>
              </span>
            </div>
          </div>
        </div>

        {/* season dial — restyle the whole site right from the hero */}
        <div className="hero-seasons" role="group" aria-label="Choose a site theme">
          <span className="hs-label">Season</span>
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`season-dot ${theme === t.id ? "is-on" : ""}`}
              style={{ background: `linear-gradient(135deg, ${t.colors[2]}, ${t.colors[3]})` }}
              onClick={() => setTheme(t.id)}
              title={t.name}
              aria-pressed={theme === t.id}
              aria-label={t.name}
            />
          ))}
          <Link className="hs-more" to="/themes" title="All themes" aria-label="All themes">
            <PaletteIcon width={14} height={14} />
          </Link>
        </div>
      </section>

      {/* ---------- Systems index ---------- */}
      <nav
        className="systems-index io-reveal"
        style={{ "--io-delay": "80ms" } as React.CSSProperties}
        aria-label="AYUSH systems"
      >
        {systems.map((s) => (
          <Link key={s.name} to={`/search?system=${s.name}`}>
            <span className="idx">{s.n}</span>
            <span className="sys">{s.name}</span>
            <span className="gloss">{s.gloss}</span>
          </Link>
        ))}
      </nav>

      <Fleuron />

      {/* ---------- Featured specimens ---------- */}
      <section className="io-reveal">
        <div className="section-head">
          <div>
            <p className="mono-label">Featured specimens</p>
            <h2>Start with plants you already know</h2>
          </div>
          <p className="head-note">Sheet 1 / {specimenCount}</p>
        </div>
        <div className="specimen-grid">
          {featuredPlants.map((plant, i) => (
            <div
              key={plant.id}
              className="io-reveal"
              style={{ "--io-delay": `${i * 60}ms` } as React.CSSProperties}
            >
              <PlantCard plant={plant} index={i + 1} />
            </div>
          ))}
        </div>
      </section>

      {/* ---------- the living strip: every specimen ---------- */}
      <section className="strip-band io-reveal" aria-label="All specimens in the collection">
        <div className="section-head strip-band-head">
          <div>
            <p className="mono-label">The living collection</p>
            <h2>All {specimenCount} specimens, drifting past</h2>
          </div>
          <Link className="text-link" to="/search">
            Browse the full index <ArrowRightIcon width={15} height={15} />
          </Link>
        </div>
        <div className="strip">
          <div className="strip-track">
            {[...allPlants, ...allPlants].map((plant, i) => (
              <Link
                key={`${plant.slug}-${i}`}
                className="strip-card"
                to={`/plants/${plant.slug}`}
                tabIndex={i < allPlants.length ? 0 : -1}
                aria-hidden={i >= allPlants.length}
              >
                {plant.image ? <img src={plant.image} alt="" loading="lazy" /> : null}
                <span className="sc-body">
                  <span className="sc-name">{plant.commonName}</span>
                  <span className="sc-latin">{plant.botanicalName}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Fleuron />

      {/* ---------- Compare band: one ailment, five systems ---------- */}
      <section className="compare-band io-reveal">
        <div className="compare-head">
          <div>
            <p className="mono-label">One concern · five readings</p>
            <h2>{featuredComparison.name}</h2>
          </div>
          <Link className="text-link" to="/compare">
            Open full comparison <ArrowRightIcon width={15} height={15} />
          </Link>
        </div>
        <p className="section-lead" style={{ maxWidth: "62ch" }}>
          {featuredComparison.description}
        </p>
        <div className="compare-rows" style={{ marginTop: "18px" }}>
          {systemOrder.map((system, i) => {
            const detail = featuredComparison.systems[system];
            const row = (
              <>
                <div className="compare-sys">
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="name">{system}</span>
                </div>
                <div className="compare-remedy">
                  <em>{detail.remedy}</em> — {detail.preparation}
                </div>
                <span className="compare-conf" data-c={detail.confidence}>
                  {detail.confidence}
                </span>
              </>
            );
            return detail.linkedPlantSlug ? (
              <Link
                key={system}
                className="compare-row"
                to={`/plants/${detail.linkedPlantSlug}`}
              >
                {row}
              </Link>
            ) : (
              <div key={system} className="compare-row">
                {row}
              </div>
            );
          })}
        </div>
      </section>

      <Fleuron />

      {/* ---------- Browse by concern ---------- */}
      <section className="io-reveal">
        <div className="section-head">
          <div>
            <p className="mono-label">Browse by concern</p>
            <h2>Come in through a question</h2>
          </div>
        </div>
        <div className="grid-3" style={{ marginTop: "18px" }}>
          {concerns.map((c, i) => (
            <Link
              key={c.title}
              className="concern io-reveal"
              style={{ "--io-delay": `${i * 60}ms` } as React.CSSProperties}
              to={`/search?ailment=${encodeURIComponent(c.ailment)}`}
            >
              <span className="concern-n">{c.n}</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <span className="concern-go">
                Explore <ArrowRightIcon width={14} height={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
