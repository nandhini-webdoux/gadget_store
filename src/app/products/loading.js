export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 animate-pulse">
      {/* Heading skeleton */}
      <div className="mb-8">
        <div className="h-10 w-56 rounded-lg bg-slate-200" />
        <div className="mt-3 h-5 w-80 rounded bg-slate-200" />
      </div>

      {/* Toolbar skeleton */}
      <div className="mb-8 flex gap-4">
        <div className="h-14 flex-1 rounded-xl bg-slate-200" />
        <div className="h-14 w-32 rounded-xl bg-slate-200" />
        <div className="h-14 w-48 rounded-xl bg-slate-200" />
      </div>

      {/* Product card skeletons */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-slate-200 p-4"
          >
            <div className="h-52 rounded-xl bg-slate-200" />
            <div className="mt-5 h-5 w-3/4 rounded bg-slate-200" />
            <div className="mt-3 h-5 w-1/2 rounded bg-slate-200" />
            <div className="mt-5 h-10 rounded-lg bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
}