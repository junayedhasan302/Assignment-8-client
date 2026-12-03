export function EventCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white dark:border-[#2E3A4E] dark:bg-[#19202C]">
      <div className="h-52 w-full animate-pulse bg-[#E6E1D8] dark:bg-[#222B3B]" />
      <div className="p-6">
        <div className="h-5 w-24 animate-pulse rounded-full bg-[#E6E1D8] dark:bg-[#222B3B]" />
        <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
        <div className="mt-4 space-y-2.5">
          <div className="h-4 w-2/3 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
        </div>
        <div className="mt-6 h-4 w-28 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
      </div>
    </div>
  );
}

export function EventGridSkeleton({ count = 6, columns = "sm:grid-cols-2 lg:grid-cols-3" }) {
  return (
    <div className={`mt-8 grid gap-7 ${columns}`}>
      {Array.from({ length: count }).map((_, index) => (
        <EventCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function EventDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 h-5 w-32 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
      <div className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white dark:border-[#2E3A4E] dark:bg-[#19202C]">
        <div className="h-64 w-full animate-pulse bg-[#E6E1D8] dark:bg-[#222B3B] sm:h-96" />
        <div className="p-6 sm:p-10">
          <div className="mb-4 h-7 w-32 animate-pulse rounded-full bg-[#E6E1D8] dark:bg-[#222B3B]" />
          <div className="mb-5 h-9 w-2/3 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
          <div className="mb-8 space-y-3">
            <div className="h-4 w-full animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
            <div className="h-4 w-4/6 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
          </div>
          <div className="grid gap-5 rounded-xl bg-[#F7F5F0] p-5 dark:bg-[#222B3B] sm:grid-cols-2">
            <div className="h-12 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
            <div className="h-12 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
          </div>
          <div className="mt-8 h-12 w-36 animate-pulse rounded-lg bg-[#E6E1D8] dark:bg-[#222B3B]" />
        </div>
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="h-24 animate-pulse rounded-xl border border-[#E6E1D8] bg-white p-5 dark:border-[#2E3A4E] dark:bg-[#222B3B]" />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="h-80 animate-pulse rounded-xl border border-[#E6E1D8] bg-white p-5 dark:border-[#2E3A4E] dark:bg-[#222B3B]" />
        <div className="h-80 animate-pulse rounded-xl border border-[#E6E1D8] bg-white p-5 dark:border-[#2E3A4E] dark:bg-[#222B3B]" />
      </div>
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="h-5 w-32 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
      <div className="h-10 w-60 animate-pulse rounded bg-[#E6E1D8] dark:bg-[#222B3B]" />
      <div className="space-y-4 rounded-2xl border border-[#E6E1D8] bg-white p-6 dark:border-[#2E3A4E] dark:bg-[#19202C]">
        <div className="h-12 w-full animate-pulse rounded-lg bg-[#E6E1D8] dark:bg-[#222B3B]" />
        <div className="h-28 w-full animate-pulse rounded-lg bg-[#E6E1D8] dark:bg-[#222B3B]" />
        <div className="h-24 w-full animate-pulse rounded-lg bg-[#E6E1D8] dark:bg-[#222B3B]" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-[#E6E1D8] dark:bg-[#222B3B]" />
      </div>
    </div>
  );
}
