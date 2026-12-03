export function Blank({ value }: { value: string }) {
  if (value === "—" || value === "-" || value.trim() === "") {
    return <span className="text-muted">—</span>;
  }

  return <>{value}</>;
}
