import { z } from "zod";

export const competitorSchema = z.object({
  id: z.string(),
  name: z.string(),
  googlePlaceId: z.string(),
  rating: z.number().nullable(),
  totalReviews: z.number().int().nullable(),
  driveTimeSeconds: z.number().int().nullable(),
});

export type Competitor = z.infer<typeof competitorSchema>;
