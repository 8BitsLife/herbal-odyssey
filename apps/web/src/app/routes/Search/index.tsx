import { useState } from "react";
import { PlantCard } from "@/components/plant/PlantCard";
import { ActionCard } from "@/components/ui/ActionCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { AilmentFilter } from "@/components/search/AilmentFilter";
import { SearchBar } from "@/components/search/SearchBar";
import { SystemFilter } from "@/components/search/SystemFilter";
import {
  getAllAilments,
  getAllSystems,
  searchPlants,
} from "@/features/plants/api";

export function SearchPage() {
  const [query, setQuery] = useState("");
  const [system, setSystem] = useState("");
  const [ailment, setAilment] = useState("");

  const results = searchPlants(query, system, ailment);

  return (
    <>
      <PageHeader
        eyebrow="The collection"
        title="Search the herbarium"
        description="Find a plant by common or botanical name, by the concern it addresses, or by the AYUSH system it belongs to."
      />
      <section className="search-shell">
        <SearchBar
          value={query}
          onChange={setQuery}
          resultCount={results.length}
        />
        <div className="filters-row">
          <AilmentFilter
            ailments={getAllAilments()}
            selected={ailment}
            onChange={setAilment}
          />
          <SystemFilter
            systems={getAllSystems()}
            selected={system}
            onChange={setSystem}
          />
        </div>
      </section>

      <section>
        <div className="section-header">
          <div>
            <p className="eyebrow">Results</p>
            <h2 className="section-title">
              {results.length} {results.length === 1 ? "specimen" : "specimens"}
            </h2>
          </div>
          <p>{query || system || ailment ? "Filtered view" : "Full collection"}</p>
        </div>
        <div className="grid-3">
          {results.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
        {results.length === 0 ? (
          <ActionCard
            eyebrow="No exact match"
            title="Try a broader keyword"
            description="You can search by common name, botanical name, ailment, or a high-level use."
          />
        ) : null}
      </section>
    </>
  );
}
