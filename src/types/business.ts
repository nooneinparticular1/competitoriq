import { z } from "zod";

export const businessSchema = z.object({
  id: z.string(),
  name: z.string(),
  businessTypeCode: z.string(),
  businessTypeLabelDe: z.string(),
  businessTypeLabelEn: z.string(),
  websiteUrl: z.string().url().nullable(),
  googlePlaceId: z.string().nullable(),
  address: z.string(),
  lat: z.number(),
  lng: z.number(),
  searchRadiusMinutes: z.number().int().min(5).max(60),
});

export type Business = z.infer<typeof businessSchema>;

export const businessClassificationSchema = z.object({
  code: z.string(),
  confidence: z.number().min(0).max(1),
  reasoning: z.string(),
  labelDe: z.string(),
  labelEn: z.string(),
});

export type BusinessClassification = z.infer<typeof businessClassificationSchema>;
