"use client";

import { importLibrary, setOptions } from "@googlemaps/js-api-loader";
import { useEffect, useRef } from "react";

type CompetitorMapProps = {
  apiKey?: string;
  business: {
    name: string;
    lat: number;
    lng: number;
    searchRadiusMinutes: number;
  };
  competitors: Array<{
    id: string;
    name: string;
    lat: number;
    lng: number;
    rating: number | null;
    driveTimeSeconds: number | null;
    driveDistanceMeters: number | null;
  }>;
  onCompetitorClick?: (competitorId: string) => void;
};

export function CompetitorMap({
  apiKey,
  business,
  competitors,
  onCompetitorClick,
}: CompetitorMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || !apiKey) {
      return;
    }

    let mounted = true;

    void (async () => {
      setOptions({ key: apiKey, v: "weekly" });
      await importLibrary("maps");

      if (!mounted || !containerRef.current || !window.google?.maps) {
        return;
      }

      const map = new window.google.maps.Map(containerRef.current, {
        center: { lat: business.lat, lng: business.lng },
        zoom: 12,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      });

      const infoWindow = new window.google.maps.InfoWindow();

      new window.google.maps.Marker({
        map,
        position: { lat: business.lat, lng: business.lng },
        title: `${business.name} (Your business)`,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          fillColor: "#0071E3",
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 2,
          scale: 8,
        },
      });

      const radiusMeters = Math.round((business.searchRadiusMinutes / 60) * 40_000);
      new window.google.maps.Circle({
        map,
        center: { lat: business.lat, lng: business.lng },
        radius: radiusMeters,
        strokeColor: "#0071E3",
        strokeOpacity: 0.4,
        strokeWeight: 1,
        fillColor: "#0071E3",
        fillOpacity: 0.08,
      });

      for (const competitor of competitors) {
        const marker = new window.google.maps.Marker({
          map,
          position: { lat: competitor.lat, lng: competitor.lng },
          title: competitor.name,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            fillColor: "#86868B",
            fillOpacity: 1,
            strokeColor: "#ffffff",
            strokeWeight: 2,
            scale: 6,
          },
        });

        marker.addListener("mouseover", () => {
          const distanceKm = competitor.driveDistanceMeters
            ? `${(competitor.driveDistanceMeters / 1000).toFixed(1)} km`
            : "-";
          const drive = competitor.driveTimeSeconds
            ? `${Math.round(competitor.driveTimeSeconds / 60)} min`
            : "-";
          const rating = competitor.rating ? `${competitor.rating.toFixed(1)}★` : "-";

          infoWindow.setContent(
            `<div style="font-size:12px;line-height:1.4"><strong>${competitor.name}</strong><br/>Rating: ${rating}<br/>Distance: ${distanceKm}<br/>Drive: ${drive}</div>`,
          );
          infoWindow.open({ anchor: marker, map });
        });

        marker.addListener("mouseout", () => {
          infoWindow.close();
        });

        marker.addListener("click", () => {
          onCompetitorClick?.(competitor.id);
        });
      }
    })();

    return () => {
      mounted = false;
    };
  }, [apiKey, business, competitors, onCompetitorClick]);

  if (!apiKey) {
    return (
      <div
        aria-label="Competitor map unavailable without API key"
        className="grid min-h-96 place-items-center rounded-xl border border-border bg-muted text-sm text-muted-foreground"
      >
        Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to render map.
      </div>
    );
  }

  return (
    <div
      aria-label="Competitor map"
      className="min-h-96 rounded-xl border border-border"
      ref={containerRef}
      role="region"
    />
  );
}
