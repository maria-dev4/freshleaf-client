import { IconType } from "react-icons";

export default function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  icon: IconType;
}) {
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-primary/40 bg-white p-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-leaf">
        <Icon size={22} />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-ink/75">{label}</p>
        <p className="truncate text-xl font-bold text-leaf">{value}</p>
      </div>
    </div>
  );
}

export function StatsSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton h-24" />
      ))}
    </div>
  );
}
