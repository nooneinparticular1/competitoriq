"use client";

type RadiusSelectorProps = {
  minutes: number;
  onChange: (value: number) => void;
};

export function RadiusSelector({ minutes, onChange }: RadiusSelectorProps) {
  const radiusKm = ((minutes / 60) * 40).toFixed(1);

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Drive-time radius</p>
        <p className="text-sm font-semibold">{minutes} min</p>
      </div>
      <input
        className="w-full"
        max={60}
        min={5}
        onChange={(event) => onChange(Number(event.target.value))}
        step={5}
        type="range"
        value={minutes}
      />
      <div className="grid place-items-center rounded-xl border border-border bg-muted/40 py-8">
        <div
          className="grid place-items-center rounded-full border-2 border-primary/60 bg-primary/10 text-xs text-primary"
          style={{ height: `${Math.max(80, minutes * 2)}px`, width: `${Math.max(80, minutes * 2)}px` }}
        >
          ~{radiusKm} km
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Approximation uses 40 km/h average speed.</p>
    </div>
  );
}
