import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  CompareIcon,
  CubeIcon,
  GithubIcon,
  LeafIcon,
  QuizIcon,
  ScanIcon,
  SearchIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/ui/Icon";
import { getPlants } from "@/features/plants/api";
import { has3dModel } from "@/features/plants/models3d";
import { THEMES } from "@/store/theme";
import { useReveal } from "@/lib/useReveal";

const plants = getPlants();

const ledger = [
  { n: plants.length, label: "Medicinal plants" },
  { n: 5, label: "Healing systems" },
  { n: new Set(plants.flatMap((p) => p.ailments)).size, label: "Symptoms indexed" },
  { n: plants.filter((p) => has3dModel(p.slug)).length, label: "Interactive 3D models" },
  { n: THEMES.length, label: "Ways to read it" },
];

const rooms = [
  {
    to: "/search",
    Icon: SearchIcon,
    name: "Search the index",
    copy: "Every specimen, filterable by system, symptom, or name.",
  },
  {
    to: "/compare",
    Icon: CompareIcon,
    name: "Compare traditions",
    copy: "One ailment, five readings — lined up side by side.",
  },
  {
    to: "/ai-tools/ask-vaidya",
    Icon: SparkleIcon,
    name: "Ask Vaidya",
    copy: "Put a plain-language question to the herbarium's records.",
  },
  {
    to: "/ai-tools/identify",
    Icon: ScanIcon,
    name: "Identify a plant",
    copy: "Show a photo to the early identification model (beta).",
  },
  {
    href: "/garden/index.html",
    Icon: CubeIcon,
    name: "Walk the living garden",
    copy: "A first-person 3D charbagh with thirty specimens planted.",
  },
  {
    to: "/learn/quiz",
    Icon: QuizIcon,
    name: "Learn & play",
    copy: "Quizzes and quests that turn reading into recall.",
  },
];

const gardeners = [
  {
    name: "Gajanan Ji Sarvesh",
    initials: "GS",
    handle: "8BitsLife",
    url: "https://github.com/8BitsLife",
    bio: "Hi, I'm Gajanan — a passionate Computer Science student and software developer with a strong interest in learning new stuff. I enjoy building modern, interactive applications and solving real-world problems through clean and efficient code. I'm always exploring new technologies, sharpening my problem-solving skills, and taking on challenging projects that help me grow as a developer.",
  },
  {
    name: "Divyansh Shukla",
    initials: "DS",
    handle: "Divyansh1809-sh",
    url: "https://github.com/Divyansh1809-sh",
    bio: "Hi, I'm Divyansh — a passionate programmer and web developer. I enjoy creating interactive websites and solving real-world problems through code. I'm constantly learning new technologies and improving my skills. My goal is to build innovative and user-friendly digital experiences.",
  },
];

export function AboutPage() {
  useReveal();

  return (
    <div className="page-stack">
      {/* ---- the site's own herbarium sheet ---- */}
      <section className="card about-folio io-reveal">
        <div className="af-head">
          <p className="mono-label">Accession № VHG-001 · the garden itself</p>
          <span className="af-stamp" aria-hidden="true">
            <LeafIcon width={20} height={20} />
          </span>
        </div>
        <h1>
          Every healing plant, <em>pressed, named, and placed</em> beside its
          neighbours.
        </h1>
        <p className="af-lead">
          Virtual Herbal Garden is a digital herbarium for AYUSH — Ayurveda,
          Yoga, Unani, Siddha, and Homeopathy. Classical texts describe the
          same plant in five different vocabularies; this catalogue lines those
          readings up on one sheet, so a name, a preparation, and a tradition
          are never more than a click apart.
        </p>
        <dl className="af-ledger">
          {ledger.map((s) => (
            <div key={s.label}>
              <dd>{s.n}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ---- what a sheet carries, and why you can lean on it ---- */}
      <section className="grid-3 io-reveal">
        <article className="card">
          <p className="eyebrow">Why it exists</p>
          <h3>Traditional knowledge, made navigable</h3>
          <p className="supporting-copy">
            A student shouldn't need five bookshelves to see how five systems
            read one remedy. The garden puts Ashwagandha's Ayurvedic rasayana,
            its Unani reading, and its homeopathic proving on the same page.
          </p>
        </article>
        <article className="card">
          <p className="eyebrow">What every sheet carries</p>
          <h3>Entries that earn their place</h3>
          <p className="supporting-copy">
            Each specimen records its botanical name, primary system, common
            preparations, ailments it is traditionally matched to, a safety
            note, a photograph — and for all of them, a hand-built 3D model
            you can turn in your hands.
          </p>
        </article>
        <article className="card">
          <p className="eyebrow">Where the facts come from</p>
          <h3>Cited, not claimed</h3>
          <p className="supporting-copy">
            Entries cite public bodies such as CCRAS and the National
            Medicinal Plants Board, and the site never prescribes.
          </p>
          <p className="af-caution">
            <ShieldIcon width={13} height={13} /> For education, not medical
            advice.
          </p>
        </article>
      </section>

      {/* ---- the rooms of the garden ---- */}
      <section className="io-reveal">
        <div className="section-head">
          <div>
            <p className="mono-label">The garden's rooms</p>
            <h2>Six doors into the same collection</h2>
          </div>
        </div>
        <div className="about-rooms">
          {rooms.map((r) => {
            const inner = (
              <>
                <span className="ar-ico">
                  <r.Icon width={18} height={18} />
                </span>
                <span className="ar-body">
                  <h3>{r.name}</h3>
                  <p>{r.copy}</p>
                </span>
                <span className="ar-go" aria-hidden="true">
                  <ArrowRightIcon width={15} height={15} />
                </span>
              </>
            );
            return r.href ? (
              <a key={r.name} className="card about-room" href={r.href}>
                {inner}
              </a>
            ) : (
              <Link key={r.name} className="card about-room" to={r.to!}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---- the gardeners ---- */}
      <section className="io-reveal">
        <div className="section-head">
          <div>
            <p className="mono-label">The gardeners</p>
            <h2>Two people tend this garden</h2>
          </div>
        </div>
        <div className="grid-2 about-gardeners">
          {gardeners.map((g) => (
            <article key={g.name} className="card gardener" tabIndex={0}>
              <span className="g-monogram" aria-hidden="true">
                {g.initials}
              </span>
              <div className="g-body">
                <h3>{g.name}</h3>
                <p className="g-gloss">Co-creator · plants the code, prunes the pixels</p>
                <a
                  className="gh-link"
                  href={g.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${g.name} on GitHub`}
                >
                  <GithubIcon width={14} height={14} />
                  {g.handle}
                </a>
                {/* unfolds beneath the name on hover / focus */}
                <div className="g-bio">
                  <div>
                    <p>{g.bio}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <p className="about-close io-reveal">
        Grown slowly, cited carefully, weeded often.
      </p>
    </div>
  );
}
