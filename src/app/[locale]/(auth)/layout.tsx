import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "CompetitorIQ Auth",
    template: "%s · CompetitorIQ",
  },
  description: "Login and registration for CompetitorIQ",
};

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
