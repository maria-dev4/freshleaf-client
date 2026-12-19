import { statusClasses } from "@/lib/format";

export default function StatusBadge({ value }: { value: string }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
        statusClasses[value] ?? "bg-mint text-ink"
      }`}
    >
      {value}
    </span>
  );
}
