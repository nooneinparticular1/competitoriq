import { z } from "zod";

export const competitorSchema = z.object({
  id: z.string(),
  name: z.string(),
  googlePlaceId: z.string(),
  address: z.string().nullable(),
  lat: z.number(),
  lng: z.number(),
  websiteUrl: z.string().url().nullable(),
  phone: z.string().nullable(),
  rating: z.number().nullable(),
  totalReviews: z.number().int().nullable(),
  priceLevel: z.number().int().nullable(),
  businessStatus: z.string().nullable(),
  openingHours: z.string().nullable(),
  driveTimeSeconds: z.number().int().nullable(),
  driveDistanceMeters: z.number().int().nullable(),
  isManuallyAdded: z.boolean(),
});

export type Competitor = z.infer<typeof competitorSchema>;
