/**
 * Placeholder shown for a moment while a service or project page loads after a
 * link click. It matches the page layout (banner, text, side card) so nothing jumps.
 */
export function PageSkeleton() {
  return (
    <div aria-busy="true" className="animate-pulse">
      <div className="h-[340px] bg-brand-deep md:mx-4 md:mt-4 md:h-[420px] md:rounded-[26px]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1fr_380px] lg:px-12">
        <div className="space-y-4">
          <div className="h-9 w-64 rounded-lg bg-mist" />
          <div className="h-4 w-full rounded bg-mist" />
          <div className="h-4 w-11/12 rounded bg-mist" />
          <div className="h-4 w-4/5 rounded bg-mist" />
          <div className="mt-10 grid gap-3.5 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-[4/5] rounded-2xl bg-mist" />
            ))}
          </div>
        </div>
        <div className="h-72 rounded-[22px] bg-mist" />
      </div>
    </div>
  );
}
