"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Recommendation = {
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  category: string;
};

export function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  const [expanded, setExpanded] = useState(false);

  const priorityVariant =
    recommendation.priority === "high"
      ? "destructive"
      : recommendation.priority === "medium"
        ? "secondary"
        : "outline";

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-medium">{recommendation.title}</p>
          <p className="text-sm text-muted-foreground">{expanded ? recommendation.description : `${recommendation.description.slice(0, 120)}${recommendation.description.length > 120 ? "..." : ""}`}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Badge variant={priorityVariant}>{recommendation.priority}</Badge>
          <Badge variant="outline">{recommendation.category}</Badge>
        </div>
      </div>
      <Button
        className="mt-3"
        onClick={() => setExpanded((value) => !value)}
        size="sm"
        type="button"
        variant="ghost"
      >
        {expanded ? "Show less" : "Show more"}
      </Button>
    </div>
  );
}
