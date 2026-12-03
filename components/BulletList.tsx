export function BulletList({
  items,
  columns = false,
}: {
  items: readonly string[];
  columns?: boolean;
}) {
  return (
    <ul
      className={
        columns
          ? "grid gap-x-10 gap-y-2 sm:grid-cols-2"
          : "space-y-2"
      }
    >
      {items.map((item, index) => (
        <li
          key={`${index}-${item}`}
          className="flex gap-3 text-base leading-snug text-ink"
        >
          <span
            aria-hidden="true"
            className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
