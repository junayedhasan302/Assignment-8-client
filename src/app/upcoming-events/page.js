"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { API_URL, EVENT_CATEGORIES } from "@/lib/api";
import { formatEventDate } from "@/lib/date";
import { EventGridSkeleton } from "@/components/shared/Skeletons";

const categories = ["All", ...EVENT_CATEGORIES];

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(`${API_URL}/events`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to load events");
        }

        const data = await response.json();
        setEvents(data);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError("Unable to load events. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-5 py-16 dark:bg-[#101D32] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#347C68]">
            Discover Opportunities
          </span>

          <h1 className="mt-3 text-4xl font-extrabold text-[#172B4D] dark:text-white sm:text-5xl">
            Upcoming Events
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#667085] dark:text-[#B8C4D6]">
            Find meaningful opportunities, connect with your community, and take
            part in activities that create positive change.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "bg-[#172B4D] text-white dark:bg-[#B94B55]"
                  : "border border-[#E6E1D8] bg-white text-[#667085] hover:border-[#347C68] hover:text-[#347C68] dark:border-[#344966] dark:bg-[#203653] dark:text-[#B8C4D6]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {!loading && !error && (
          <p className="mt-10 text-sm font-semibold text-[#667085] dark:text-[#B8C4D6]">
            Showing {filteredEvents.length} upcoming{" "}
            {filteredEvents.length === 1 ? "event" : "events"}
          </p>
        )}

        {loading && <EventGridSkeleton count={6} />}

        {!loading && error && (
          <p className="py-20 text-center text-sm font-medium text-[#B94B55]">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="mt-5 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <article
                key={event._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-[#344966] dark:bg-[#203653]"
              >
                <div className="relative h-56 w-full">
                  <Image
                    src={event.thumbnail}
                    alt={event.title || "Event image"}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full bg-[#347C68]/10 px-3 py-1 text-xs font-bold text-[#347C68] dark:text-[#6EC7AE]">
                    {event.category}
                  </span>

                  <h2 className="mt-4 text-xl font-bold text-[#172B4D] dark:text-white">
                    {event.title}
                  </h2>

                  <div className="mt-4 space-y-2 text-sm text-[#667085] dark:text-[#B8C4D6]">
                    <p className="flex items-center gap-2">
                      <MapPin size={16} className="shrink-0 text-[#347C68]" />
                      <span className="truncate">{event.location}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <CalendarDays
                        size={16}
                        className="shrink-0 text-[#B94B55]"
                      />
                      {formatEventDate(event.date)}
                    </p>
                  </div>

                  <div className="mt-auto pt-6">
                    <Link
                      href={`/events/${event._id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B94B55] hover:underline"
                    >
                      View Event
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {filteredEvents.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <h2 className="text-xl font-bold text-[#172B4D] dark:text-white">
                  No Events Found
                </h2>

                <p className="mt-2 text-sm text-[#667085] dark:text-[#B8C4D6]">
                  No upcoming events are currently available in this category.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
