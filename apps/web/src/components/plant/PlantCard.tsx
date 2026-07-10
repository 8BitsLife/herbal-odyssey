import { Link } from "react-router-dom";
import type { Plant } from "@/features/plants/types";
import { ArrowRightIcon } from "@/components/ui/Icon";

type PlantCardProps = {
  plant: Plant;
  index?: number;
};

export function PlantCard({ plant, index }: PlantCardProps) {
  const catalogNumber = index ?? (Number(plant.id) || 1);
  const catalog = `N° ${String(catalogNumber).padStart(2, "0")}`;

  // Full-photo card with a parchment collector's label; plants without a
  // photo fall back to the plate layout below.
  const overlay = Boolean(plant.image);

  if (overlay) {
    return (
      <Link className="plant-card plant-card--overlay" to={`/plants/${plant.slug}`}>
        <img className="pco-img" src={plant.image} alt="" loading="lazy" />
        <span className="specimen-cat">{catalog}</span>
        <span className="specimen-system">{plant.primarySystem}</span>
        <div className="pco-label">
          <span className="label-tape" aria-hidden="true" />
          <h3>{plant.commonName}</h3>
          <p className="latin-name">{plant.botanicalName}</p>
          <p className="supporting-copy">
            <mark>{plant.summary}</mark>
          </p>
          <div className="plant-card-foot">
            <span className="specimen-open">
              Open specimen <ArrowRightIcon width={14} height={14} />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link className="plant-card" to={`/plants/${plant.slug}`}>
      <div className="specimen-plate">
        <span className="specimen-cat">{catalog}</span>
        <span className="specimen-system">{plant.primarySystem}</span>
        {plant.image ? (
          <img src={plant.image} alt={plant.commonName} loading="lazy" />
        ) : (
          <span className="glyph">{plant.commonName.slice(0, 1)}</span>
        )}
      </div>
      <div className="plant-card-body">
        <h3>{plant.commonName}</h3>
        <p className="latin-name">{plant.botanicalName}</p>
        <p className="supporting-copy">{plant.summary}</p>
        <div className="plant-card-foot">
          <span className="specimen-open">
            Open specimen <ArrowRightIcon width={14} height={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
