import { z } from "zod";

export const businessSchema = z.object({
  id: z.string(),
  name: z.string(),
  businessTypeCode: z.string(),
  address: z.string(),
  lat: z.number(),
  lng: z.number(),
  searchRadiusMinutes: z.number().int().min(5).max(60),
});

export type Business = z.infer<typeof businessSchema>;
