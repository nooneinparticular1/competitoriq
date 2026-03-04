import { getCached, setCache } from "@/lib/db/cache";
import { PlaceSearchResult } from "@/lib/maps/types";

export async function searchCompetitors(): Promise<PlaceSearchResult[]> {
  void getCached;
  void setCache;
  return [];
}

export async function getPlaceDetails() {
  return null;
}
