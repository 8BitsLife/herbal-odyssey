import { GithubIcon, LeafIcon } from "@/components/ui/Icon";
import { getPlants } from "@/features/plants/api";

const specimenCount = getPlants().length;

const gardeners = [
  { name: "8BitsLife", url: "https://github.com/8BitsLife" },
  { name: "Divyansh1809-sh", url: "https://github.com/Divyansh1809-sh" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="fleuron" aria-hidden="true">
          <LeafIcon width={13} height={13} />
        </div>
        <div className="footer-row">
          <p>
            A digital herbarium for the five AYUSH traditions — Ayurveda, Yoga,
            Unani, Siddha, and Homeopathy.
          </p>
          <small>
            {specimenCount} specimens · cited to CCRAS &amp; NMPB
            <br />
            For education, not medical advice.
          </small>
        </div>
        <div className="footer-credits">
          <span className="fc-label">Planted &amp; tended by</span>
          {gardeners.map((g) => (
            <a
              key={g.name}
              className="gh-link"
              href={g.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${g.name} on GitHub`}
            >
              <GithubIcon width={14} height={14} />
              {g.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
