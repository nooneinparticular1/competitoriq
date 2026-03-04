export type LatLng = {
  lat: number;
  lng: number;
};

export type PlaceSearchResult = {
  placeId: string;
  name: string;
  location: LatLng;
  address?: string;
};
