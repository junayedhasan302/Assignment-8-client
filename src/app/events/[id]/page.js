import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, UserRound, Tag } from "lucide-react";
import JoinEventButton from "@/components/events/JoinEventButton";
import { API_URL } from "@/lib/api";
import { formatEventDate } from "@/lib/date";

async function getEvent(id) {
  try {
    // Cache chara prottek bar fresh event ana
    const response = await fetch(`${API_URL}/events/${id}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Event fetch error:", error);
    return null;
  }
}

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  const event = await getEvent(id);

  if (!event) {
    notFound();
  }

  const eventDate = formatEventDate(event.date);

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-4 py-10 text-[#172B4D] dark:bg-[#12161F] dark:text-[#F8FAFC]">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/upcoming-events"
          className="mb-6 inline-flex items-center gap-2 font-medium text-[#496B9A] transition hover:text-[#B94B55] dark:text-[#8FB0DE] dark:hover:text-[#D6AD55]"
        >
          <ArrowLeft size={18} />
          Back to Events
        </Link>

        <article className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white shadow-sm dark:border-[#2E3A4E] dark:bg-[#19202C]">
          {event.thumbnail && (
            <div className="h-64 w-full overflow-hidden sm:h-96">
              <img
                src={event.thumbnail}
                alt={event.title || "Event thumbnail"}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-10">
            {event.category && (
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F7F5F0] px-4 py-2 text-sm font-semibold text-[#B94B55] dark:bg-[#222B3B] dark:text-[#E58A92]">
                <Tag size={15} />
                {event.category}
              </span>
            )}

            <h1 className="mb-5 text-3xl font-bold text-[#172B4D] dark:text-white sm:text-4xl">
              {event.title}
            </h1>

            <p className="mb-8 whitespace-pre-line leading-8 text-[#667085] dark:text-[#CBD5E1]">
              {event.description}
            </p>

            <div className="grid gap-5 rounded-xl bg-[#F7F5F0] p-5 dark:bg-[#222B3B] sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <CalendarDays className="shrink-0 text-[#B94B55]" size={22} />
                <div>
                  <p className="text-sm text-[#667085] dark:text-[#CBD5E1]">
                    Event Date
                  </p>
                  <p className="font-semibold text-[#172B4D] dark:text-white">
                    {eventDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="shrink-0 text-[#347C68]" size={22} />
                <div>
                  <p className="text-sm text-[#667085] dark:text-[#CBD5E1]">
                    Location
                  </p>
                  <p className="font-semibold text-[#172B4D] dark:text-white">
                    {event.location || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:col-span-2">
                <UserRound className="shrink-0 text-[#496B9A]" size={22} />
                <div>
                  <p className="text-sm text-[#667085] dark:text-[#CBD5E1]">
                    Organizer
                  </p>
                  <p className="break-all font-semibold text-[#172B4D] dark:text-white">
                    {event.creatorEmail || "Unknown"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <JoinEventButton
                eventId={event._id.toString()}
                creatorEmail={event.creatorEmail}
              />
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
