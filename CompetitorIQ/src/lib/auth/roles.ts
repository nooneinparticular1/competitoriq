export const ROLES = ["admin", "analyst", "viewer"] as const;
export type AppRole = (typeof ROLES)[number];
