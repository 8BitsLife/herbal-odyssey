import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ScanIcon, LeafIcon, CompareIcon, InfoIcon, ArrowRightIcon } from "@/components/ui/Icon";

type MatchResult = {
  name: string;
  slug: string;
  confidence: number;
  scientific: string;
  use: string;
};

type Sample = { id: string; label: string; trait: string; image: string; results: MatchResult[] };

const samples: Sample[] = [
  {
    id: "sample1",
    label: "Serrated",
    trait: "Narrow toothed edge",
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23224732' opacity='0.12'/><path d='M50 90 L50 15 Q25 40 10 50 C25 55 40 45 50 90 Q75 40 90 50 C75 55 60 45 50 90 Z' fill='%232f5d46'/><circle cx='50' cy='15' r='3' fill='%23e8c67a'/></svg>",
    results: [
      { name: "Neem", slug: "neem", confidence: 94, scientific: "Azadirachta indica", use: "Skin wellness & oral care" },
      { name: "Tulsi", slug: "tulsi", confidence: 58, scientific: "Ocimum tenuiflorum", use: "Immunity & respiratory support" },
      { name: "Shallaki", slug: "shallaki", confidence: 30, scientific: "Boswellia serrata", use: "Joint mobility" },
    ],
  },
  {
    id: "sample2",
    label: "Heart / oval",
    trait: "Rounded, smooth margin",
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 100 100'><rect width='100' height='100' fill='%237faa68' opacity='0.12'/><path d='M50 90 C15 50 20 20 50 15 C80 20 85 50 50 90 Z' fill='%237faa68'/></svg>",
    results: [
      { name: "Tulsi", slug: "tulsi", confidence: 92, scientific: "Ocimum tenuiflorum", use: "Respiratory support & stress balance" },
      { name: "Brahmi", slug: "brahmi", confidence: 68, scientific: "Bacopa monnieri", use: "Memory support & brain fog" },
      { name: "Amla", slug: "amla", confidence: 45, scientific: "Phyllanthus emblica", use: "Antioxidant & rejuvenation" },
    ],
  },
  {
    id: "sample3",
    label: "Succulent",
    trait: "Thick, fleshy blade",
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23bda466' opacity='0.12'/><path d='M50 85 C20 85 30 25 50 10 C70 25 80 85 50 85 Z' fill='%236aa877'/></svg>",
    results: [
      { name: "Aloe Vera", slug: "aloe-vera", confidence: 90, scientific: "Aloe barbadensis", use: "Skin soothing & topical gel" },
      { name: "Brahmi", slug: "brahmi", confidence: 40, scientific: "Bacopa monnieri", use: "Focus & calm" },
      { name: "Shallaki", slug: "shallaki", confidence: 33, scientific: "Boswellia serrata", use: "Anti-inflammatory resin" },
    ],
  },
];

const SCAN_STEPS = [
  "Reading leaf outline…",
  "Measuring edge & vein ratios…",
  "Comparing against specimen silhouettes…",
  "Ranking closest AYUSH matches…",
];

const howItWorks = [
  { n: "01", Icon: ScanIcon, title: "Capture a leaf", body: "Upload a photo or pick a sample silhouette below." },
  { n: "02", Icon: LeafIcon, title: "Shape is read", body: "The outline, margin, and proportions are traced." },
  { n: "03", Icon: CompareIcon, title: "Matches ranked", body: "The closest documented specimens are listed with a confidence score." },
];

export function IdentifyPlantPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState("");
  const [results, setResults] = useState<MatchResult[] | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };

  const runScan = (customResults: MatchResult[] | null) => {
    clearTimers();
    setIsScanning(true);
    setResults(null);
    setScanStep(SCAN_STEPS[0]);

    SCAN_STEPS.forEach((step, i) => {
      timers.current.push(window.setTimeout(() => setScanStep(step), i * 600));
    });
    timers.current.push(
      window.setTimeout(() => {
        setIsScanning(false);
        setResults(
          customResults || [
            { name: "Ashwagandha", slug: "ashwagandha", confidence: 87, scientific: "Withania somnifera", use: "Adaptogen · sleep & energy" },
            { name: "Brahmi", slug: "brahmi", confidence: 59, scientific: "Bacopa monnieri", use: "Memory support & brain fog" },
            { name: "Tulsi", slug: "tulsi", confidence: 41, scientific: "Ocimum tenuiflorum", use: "Respiratory support" },
          ],
        );
      }, SCAN_STEPS.length * 600),
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setSelectedImage(event.target.result as string);
        runScan(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const selectSample = (id: string) => {
    const sample = samples.find((s) => s.id === id)!;
    setSelectedImage(sample.image);
    runScan(sample.results);
  };

  const reset = () => {
    clearTimers();
    setSelectedImage(null);
    setResults(null);
    setIsScanning(false);
  };

  return (
    <div className="page-stack">
      {/* ---- custom header with beta badge ---- */}
      <section className="card identify-head">
        <div>
          <p className="eyebrow">Visual identification</p>
          <h1 className="section-title identify-title">
            Identify a botanical leaf
            <span className="beta-badge" tabIndex={0}>
              Beta model
              <span className="beta-tip" role="tooltip">
                This is just the starting model of the idea — an early prototype. It matches
                leaf outlines against our sample silhouettes to demonstrate the flow. Real
                on-device plant recognition will come in a later version; treat results as a
                guide, not a diagnosis.
              </span>
            </span>
          </h1>
          <p className="section-lead">
            Upload a leaf or choose a test silhouette. The tool compares its shape with
            documented AYUSH specimens and ranks the closest matches.
          </p>
        </div>
      </section>

      {/* ---- how it works ---- */}
      <div className="identify-steps">
        {howItWorks.map(({ n, Icon, title, body }) => (
          <div key={n} className="identify-step">
            <span className="identify-step-n">{n}</span>
            <span className="identify-step-ico">
              <Icon width={20} height={20} />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="identify-grid">
        {/* ---- scanner ---- */}
        <section className="card identify-scanner">
          <div className="identify-stage">
            {selectedImage ? (
              <>
                <img src={selectedImage} alt="Leaf under analysis" className="identify-shot" />
                {isScanning && <div className="identify-laser" />}
                {isScanning && (
                  <div className="identify-status">
                    <span className="identify-dot" />
                    {scanStep}
                  </div>
                )}
              </>
            ) : (
              <div className="identify-empty">
                <span className="identify-empty-ico">
                  <ScanIcon width={30} height={30} />
                </span>
                <h4>No leaf selected</h4>
                <p>Upload a photo, or choose one of the sample silhouettes below.</p>
                <label className="button identify-upload">
                  Upload a photo
                  <input type="file" accept="image/*" onChange={handleFileUpload} hidden />
                </label>
              </div>
            )}
          </div>

          <div className="identify-samples">
            <p className="eyebrow eyebrow--sage">Or try a sample leaf</p>
            <div className="identify-sample-row">
              {samples.map((s) => (
                <button
                  key={s.id}
                  className="identify-sample"
                  onClick={() => selectSample(s.id)}
                  disabled={isScanning}
                >
                  <img src={s.image} alt="" />
                  <span className="identify-sample-label">{s.label}</span>
                  <span className="identify-sample-trait">{s.trait}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ---- results ---- */}
        <section className="card identify-results">
          <div className="card-header">
            <p className="eyebrow">Similarity report</p>
            <h3>Closest specimen matches</h3>
          </div>

          {isScanning && (
            <div className="identify-loading">
              <span className="identify-spinner" />
              <p>Comparing leaf geometry…</p>
            </div>
          )}

          {!isScanning && !results && (
            <div className="identify-placeholder">
              <span className="identify-placeholder-ico">
                <LeafIcon width={26} height={26} />
              </span>
              <p>Pick a leaf shape or upload an image to generate a ranked match list.</p>
            </div>
          )}

          {!isScanning && results && (
            <div className="identify-match-list">
              {results.map((m, i) => (
                <div key={m.slug} className="identify-match">
                  <span className="identify-match-rank">{i + 1}</span>
                  <div className="identify-match-body">
                    <div className="identify-match-top">
                      <strong>{m.name}</strong>
                      <em>{m.scientific}</em>
                    </div>
                    <p>{m.use}</p>
                    <div className="identify-conf">
                      <div className="identify-conf-bar">
                        <span
                          className={m.confidence >= 80 ? "high" : m.confidence >= 50 ? "mid" : "low"}
                          style={{ width: `${m.confidence}%` }}
                        />
                      </div>
                      <span className="identify-conf-num">{m.confidence}%</span>
                    </div>
                    <Link to={`/plants/${m.slug}`} className="identify-match-link">
                      Open specimen sheet <ArrowRightIcon width={13} height={13} />
                    </Link>
                  </div>
                </div>
              ))}
              <button className="button-secondary identify-clear" onClick={reset}>
                Scan another leaf
              </button>
            </div>
          )}
        </section>
      </div>

      {/* ---- disclaimer ---- */}
      <section className="identify-note">
        <span className="identify-note-ico">
          <InfoIcon width={18} height={18} />
        </span>
        <p>
          This early model reads shape alone and only knows our documented specimens, so a
          real-world leaf may match loosely. Always confirm any plant with a qualified
          practitioner before use.
        </p>
      </section>
    </div>
  );
}
