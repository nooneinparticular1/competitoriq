export function StrengthWeakness({
  strengths,
  weaknesses,
}: {
  strengths: string[];
  weaknesses: string[];
}) {
  return (
    <div className="grid gap-4 rounded-xl border border-border bg-card p-4 md:grid-cols-2">
      <div>
        <p className="mb-2 text-sm font-semibold text-success">Strengths</p>
        <ul className="space-y-1 text-sm text-muted-foreground">
          {strengths.length === 0 ? <li>-</li> : null}
          {strengths.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold text-destructive">Weaknesses</p>
        <ul className="space-y-1 text-sm text-muted-foreground">
          {weaknesses.length === 0 ? <li>-</li> : null}
          {weaknesses.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
