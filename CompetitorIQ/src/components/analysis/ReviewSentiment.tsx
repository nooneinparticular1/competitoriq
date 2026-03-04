"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type SentimentItem = {
  theme: string;
  score: number;
};

export function ReviewSentiment({
  positive,
  negative,
}: {
  positive: SentimentItem[];
  negative: SentimentItem[];
}) {
  const merged = [
    ...positive.slice(0, 5).map((item) => ({ ...item, category: "Positive" })),
    ...negative.slice(0, 5).map((item) => ({ ...item, category: "Negative" })),
  ];

  return (
    <div aria-label="Review sentiment chart" className="h-96 rounded-xl border border-border bg-card p-4" role="region">
      <p className="mb-2 text-sm font-semibold text-muted-foreground">Review Sentiment Themes</p>
      <ResponsiveContainer height="100%" width="100%">
        <BarChart data={merged} layout="vertical" margin={{ top: 8, right: 16, left: 16, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis dataKey="theme" type="category" width={130} />
          <Tooltip />
          <Bar dataKey="score" fill="#34c759" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
