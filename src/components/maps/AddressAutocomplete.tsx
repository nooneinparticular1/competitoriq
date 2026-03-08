"use client";

import { importLibrary, setOptions } from "@googlemaps/js-api-loader";
import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";

type AddressAutocompleteProps = {
  apiKey?: string;
  onAddressSelected: (address: {
    formattedAddress: string;
    lat: number;
    lng: number;
    placeId: string;
  }) => void;
};

export function AddressAutocomplete({ apiKey, onAddressSelected }: AddressAutocompleteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [fallbackValue, setFallbackValue] = useState("");

  useEffect(() => {
    if (!apiKey || !inputRef.current) {
      return;
    }

    let active = true;

    void (async () => {
      setOptions({
        key: apiKey,
        v: "weekly",
      });

      await importLibrary("places");

      if (!active || !inputRef.current || !window.google?.maps?.places) {
        return;
      }

      const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
        fields: ["formatted_address", "geometry", "place_id"],
        types: ["address"],
      });

      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        const lat = place.geometry?.location?.lat();
        const lng = place.geometry?.location?.lng();

        if (!place.formatted_address || !place.place_id || lat === undefined || lng === undefined) {
          return;
        }

        onAddressSelected({
          formattedAddress: place.formatted_address,
          lat,
          lng,
          placeId: place.place_id,
        });
      });
    })();

    return () => {
      active = false;
    };
  }, [apiKey, onAddressSelected]);

  if (!apiKey) {
    return (
      <Input
        onChange={(event) => {
          const value = event.target.value;
          setFallbackValue(value);
          onAddressSelected({
            formattedAddress: value,
            lat: 0,
            lng: 0,
            placeId: "manual",
          });
        }}
        placeholder="Street, city"
        value={fallbackValue}
      />
    );
  }

  return <Input placeholder="Search address" ref={inputRef} />;
}
