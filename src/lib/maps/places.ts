import { getBusinessTypeByCode } from "@/lib/data/business-types";
import { getCached, setCache } from "@/lib/db/cache";
import type { PlaceDetails, PlaceSearchResult } from "@/lib/maps/types";

const GOOGLE_PLACES_BASE = "https://places.googleapis.com/v1";

function getApiKey(): string {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    throw new Error("GOOGLE_MAPS_API_KEY is missing");
  }

  return key;
}

function haversineMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const earthRadius = 6_371_000;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLng / 2) ** 2;

  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function mapSearchResult(place: {
  id?: string;
  displayName?: { text?: string };
  location?: { latitude?: number; longitude?: number };
  formattedAddress?: string;
}): PlaceSearchResult | null {
  if (!place.id || !place.displayName?.text || place.location?.latitude === undefined || place.location?.longitude === undefined) {
    return null;
  }

  return {
    placeId: place.id,
    name: place.displayName.text,
    location: {
      lat: place.location.latitude,
      lng: place.location.longitude,
    },
    address: place.formattedAddress,
  };
}

export async function searchCompetitors(
  db: D1Database,
  businessTypeCode: string,
  lat: number,
  lng: number,
  radiusMeters: number,
): Promise<PlaceSearchResult[]> {
  const businessType = getBusinessTypeByCode(businessTypeCode);
  if (!businessType) {
    return [];
  }

  const terms = businessType.google_search_terms.slice(0, 3);
  const allResults: PlaceSearchResult[] = [];

  for (const term of terms) {
    const cacheKey = `places:search:${businessTypeCode}:${term}:${lat.toFixed(4)},${lng.toFixed(4)}:${radiusMeters}`;
    const cached = await getCached<PlaceSearchResult[]>(db, cacheKey);

    if (cached) {
      allResults.push(...cached);
      continue;
    }

    const response = await fetch(`${GOOGLE_PLACES_BASE}/places:searchText`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": getApiKey(),
        "x-goog-fieldmask": "places.id,places.displayName,places.formattedAddress,places.location",
      },
      body: JSON.stringify({
        textQuery: term,
        maxResultCount: 20,
        locationBias: {
          circle: {
            center: {
              latitude: lat,
              longitude: lng,
            },
            radius: radiusMeters,
          },
        },
      }),
    });

    if (!response.ok) {
      continue;
    }

    const json = (await response.json()) as {
      places?: Array<{
        id?: string;
        displayName?: { text?: string };
        location?: { latitude?: number; longitude?: number };
        formattedAddress?: string;
      }>;
    };

    const mapped = (json.places ?? [])
      .map(mapSearchResult)
      .filter((value): value is PlaceSearchResult => value !== null)
      .filter((result) => haversineMeters(lat, lng, result.location.lat, result.location.lng) <= radiusMeters);

    await setCache(db, cacheKey, mapped, "google_places", 7 * 24 * 60 * 60);
    allResults.push(...mapped);
  }

  const deduped = new Map<string, PlaceSearchResult>();
  for (const result of allResults) {
    deduped.set(result.placeId, result);
  }

  return Array.from(deduped.values());
}

function mapDetailsResponse(place: {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  location?: { latitude?: number; longitude?: number };
  websiteUri?: string;
  nationalPhoneNumber?: string;
  rating?: number;
  userRatingCount?: number;
  priceLevel?: string;
  businessStatus?: string;
  regularOpeningHours?: unknown;
  reviews?: Array<{
    originalText?: { text?: string };
    rating?: number;
    publishTime?: string;
    textLanguageCode?: string;
    authorAttribution?: { displayName?: string };
  }>;
}): PlaceDetails | null {
  if (!place.id || !place.displayName?.text || place.location?.latitude === undefined || place.location?.longitude === undefined) {
    return null;
  }

  return {
    placeId: place.id,
    name: place.displayName.text,
    address: place.formattedAddress,
    location: {
      lat: place.location.latitude,
      lng: place.location.longitude,
    },
    websiteUrl: place.websiteUri,
    phone: place.nationalPhoneNumber,
    rating: place.rating,
    totalReviews: place.userRatingCount,
    priceLevel: place.priceLevel ? Number(place.priceLevel.replace("PRICE_LEVEL_", "")) : undefined,
    businessStatus: place.businessStatus,
    openingHours: place.regularOpeningHours ? JSON.stringify(place.regularOpeningHours) : undefined,
    reviews: (place.reviews ?? []).map((review) => ({
      authorName: review.authorAttribution?.displayName,
      rating: review.rating ?? 0,
      text: review.originalText?.text,
      language: review.textLanguageCode,
      publishTime: review.publishTime,
    })),
  };
}

export async function getPlaceDetails(db: D1Database, placeId: string): Promise<PlaceDetails | null> {
  const cacheKey = `places:details:${placeId}`;
  const cached = await getCached<PlaceDetails>(db, cacheKey);
  if (cached) {
    return cached;
  }

  const response = await fetch(`${GOOGLE_PLACES_BASE}/places/${encodeURIComponent(placeId)}`, {
    method: "GET",
    headers: {
      "x-goog-api-key": getApiKey(),
      "x-goog-fieldmask":
        "id,displayName,formattedAddress,location,websiteUri,nationalPhoneNumber,rating,userRatingCount,priceLevel,businessStatus,regularOpeningHours,reviews",
    },
  });

  if (!response.ok) {
    return null;
  }

  const json = (await response.json()) as {
    id?: string;
    displayName?: { text?: string };
    formattedAddress?: string;
    location?: { latitude?: number; longitude?: number };
    websiteUri?: string;
    nationalPhoneNumber?: string;
    rating?: number;
    userRatingCount?: number;
    priceLevel?: string;
    businessStatus?: string;
    regularOpeningHours?: unknown;
    reviews?: Array<{
      originalText?: { text?: string };
      rating?: number;
      publishTime?: string;
      textLanguageCode?: string;
      authorAttribution?: { displayName?: string };
    }>;
  };

  const details = mapDetailsResponse(json);
  if (!details) {
    return null;
  }

  await setCache(db, cacheKey, details, "google_places", 7 * 24 * 60 * 60);

  if (details.reviews.length > 0) {
    await setCache(db, `places:reviews:${placeId}`, details.reviews, "google_places", 24 * 60 * 60);
  }

  return details;
}
