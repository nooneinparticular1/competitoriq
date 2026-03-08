import { z } from "zod";

export const analysisStatusSchema = z.enum([
  "pending",
  "collecting",
  "analyzing",
  "complete",
  "failed",
]);

export const analysisSchema = z.object({
  id: z.string(),
  status: analysisStatusSchema,
  progress: z.number().int().min(0).max(100),
  progressMessage: z.string().nullable(),
});

export type Analysis = z.infer<typeof analysisSchema>;
