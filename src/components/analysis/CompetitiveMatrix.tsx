"use client";

import { ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";

type MatrixPoint = {
  name: string;
  priceLevel: number;
  rating: number;
  totalReviews: number;
  isBusiness?: boolean;
};

export function CompetitiveMatrix({ points }: { points: MatrixPoint[] }) {
  return (
    <div aria-label="Positioning matrix chart" className="h-80 rounded-xl border border-border bg-card p-4" role="region">
      <p className="mb-2 text-sm font-semibold text-muted-foreground">Positioning Matrix</p>
      <ResponsiveContainer height="100%" width="100%">
        <ScatterChart margin={{ top: 12, right: 24, bottom: 12, left: 12 }}>
          <XAxis dataKey="priceLevel" domain={[0, 4]} name="Price" type="number" />
          <YAxis dataKey="rating" domain={[0, 5]} name="Rating" type="number" />
          <ZAxis dataKey="totalReviews" range={[80, 500]} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            labelFormatter={(_, payload) => payload?.[0]?.payload?.name ?? "Point"}
          />
          <Scatter data={points} fill="#86868b" shape="circle" />
          <Scatter data={points.filter((point) => point.isBusiness)} fill="#0071e3" shape="circle" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
