import { getPlants } from "@/features/plants/api";

export function getFeaturedPlants() {
  return getPlants().slice(0, 3);
}

export function getHeroPlants() {
  return getPlants().slice(0, 4);
}
