import { z } from "zod";

export const roleSchema = z.enum(["admin", "analyst", "viewer"]);

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  role: roleSchema,
  locale: z.enum(["de", "en"]),
});

export type User = z.infer<typeof userSchema>;
