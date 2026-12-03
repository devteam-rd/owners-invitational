const tones: Record<string, string> = {
  Tentative: "border-gold text-ink",
  Confirmed: "border-teal text-teal-ink",
  "Not started": "border-line text-muted",
  Open: "border-line text-muted",
};

export function StatusText({ status }: { status: string }) {
  const tone = tones[status] ?? "border-line text-ink";

  return (
    <span
      className={`inline-block border px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${tone}`}
    >
      {status}
    </span>
  );
}
