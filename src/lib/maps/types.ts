export type LatLng = {
  lat: number;
  lng: number;
};

export type PlaceReview = {
  authorName?: string;
  rating: number;
  text?: string;
  language?: string;
  publishTime?: string;
};

export type PlaceSearchResult = {
  placeId: string;
  name: string;
  location: LatLng;
  address?: string;
};

export type PlaceDetails = {
  placeId: string;
  name: string;
  address?: string;
  location: LatLng;
  websiteUrl?: string;
  phone?: string;
  rating?: number;
  totalReviews?: number;
  priceLevel?: number;
  businessStatus?: string;
  openingHours?: string;
  reviews: PlaceReview[];
};

export type DriveTimeResult = {
  placeId: string;
  driveTimeSeconds: number;
  driveDistanceMeters: number;
};
