import { describe, expect, it } from "vitest";
import {
  getPlantBySlug,
  getRelatedPlants,
  getPlants,
  searchPlants,
} from "@/features/plants/api";

describe("plants api helpers", () => {
  it("returns mock plants", () => {
    expect(getPlants().length).toBeGreaterThan(3);
  });

  it("finds tulsi by slug", () => {
    expect(getPlantBySlug("tulsi")?.commonName).toBe("Tulsi");
  });

  it("filters by query and ailment", () => {
    const results = searchPlants("support", "Ayurveda", "Stress");
    expect(results.some((plant) => plant.slug === "ashwagandha")).toBe(true);
  });

  it("returns related plants", () => {
    expect(getRelatedPlants("ashwagandha").length).toBeGreaterThan(0);
  });
});
