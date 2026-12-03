import { EventDetailsSkeleton } from "@/components/shared/Skeletons";

export default function EventDetailsLoading() {
  return (
    <main className="min-h-screen bg-[#F7F5F0] px-4 py-10 dark:bg-[#101D32]">
      <EventDetailsSkeleton />
    </main>
  );
}
