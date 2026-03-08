import { getCached, setCache } from "@/lib/db/cache";
import type { DriveTimeResult, LatLng } from "@/lib/maps/types";

const GOOGLE_ROUTES_BASE = "https://routes.googleapis.com/distanceMatrix/v2:computeRouteMatrix";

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

function fallbackDriveEstimate(origin: LatLng, destination: LatLng, placeId: string): DriveTimeResult {
  const meters = haversineMeters(origin.lat, origin.lng, destination.lat, destination.lng);
  const speedMetersPerSecond = 40_000 / 3_600;

  return {
    placeId,
    driveDistanceMeters: Math.round(meters),
    driveTimeSeconds: Math.round(meters / speedMetersPerSecond),
  };
}

export async function calculateDriveTimes(
  db: D1Database,
  origin: LatLng,
  destinations: Array<{ placeId: string; location: LatLng }>,
): Promise<DriveTimeResult[]> {
  if (destinations.length === 0) {
    return [];
  }

  const cachedResults: DriveTimeResult[] = [];
  const missing: Array<{ placeId: string; location: LatLng }> = [];

  for (const destination of destinations) {
    const cacheKey = `routes:${origin.lat.toFixed(5)},${origin.lng.toFixed(5)}:${destination.location.lat.toFixed(5)},${destination.location.lng.toFixed(5)}`;
    const cached = await getCached<DriveTimeResult>(db, cacheKey);

    if (cached) {
      cachedResults.push(cached);
    } else {
      missing.push(destination);
    }
  }

  if (missing.length === 0) {
    return cachedResults;
  }

  let computed: DriveTimeResult[] = [];

  try {
    const response = await fetch(GOOGLE_ROUTES_BASE, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": getApiKey(),
        "x-goog-fieldmask": "originIndex,destinationIndex,duration,distanceMeters",
      },
      body: JSON.stringify({
        origins: [
          {
            waypoint: {
              location: {
                latLng: {
                  latitude: origin.lat,
                  longitude: origin.lng,
                },
              },
            },
          },
        ],
        destinations: missing.slice(0, 25).map((destination) => ({
          waypoint: {
            location: {
              latLng: {
                latitude: destination.location.lat,
                longitude: destination.location.lng,
              },
            },
          },
        })),
        travelMode: "DRIVE",
      }),
    });

    if (response.ok) {
      const text = await response.text();
      const lines = text
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      computed = lines
        .map((line) => JSON.parse(line) as { destinationIndex?: number; duration?: string; distanceMeters?: number })
        .map((row) => {
          const destinationIndex = row.destinationIndex ?? 0;
          const destination = missing[destinationIndex];
          const seconds = row.duration ? Number(row.duration.replace("s", "")) : 0;

          return {
            placeId: destination?.placeId ?? "",
            driveTimeSeconds: Math.round(seconds),
            driveDistanceMeters: row.distanceMeters ?? 0,
          } satisfies DriveTimeResult;
        })
        .filter((result) => result.placeId);
    }
  } catch {
    computed = [];
  }

  if (computed.length === 0) {
    computed = missing.map((destination) =>
      fallbackDriveEstimate(origin, destination.location, destination.placeId),
    );
  }

  for (const result of computed) {
    const destination = missing.find((item) => item.placeId === result.placeId);
    if (!destination) {
      continue;
    }

    const cacheKey = `routes:${origin.lat.toFixed(5)},${origin.lng.toFixed(5)}:${destination.location.lat.toFixed(5)},${destination.location.lng.toFixed(5)}`;
    await setCache(db, cacheKey, result, "google_routes", 30 * 24 * 60 * 60);
  }

  return [...cachedResults, ...computed];
}
