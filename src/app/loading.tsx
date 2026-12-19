export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
      <img src="/icon.svg" alt="" className="h-20 w-20 animate-pulse" />
      <div className="h-1.5 w-40 overflow-hidden rounded-full bg-secondary">
        <div className="skeleton h-full w-full !rounded-full" />
      </div>
      <p className="text-sm font-medium text-leaf">
        Loading fresh groceries...
      </p>
    </div>
  );
}
