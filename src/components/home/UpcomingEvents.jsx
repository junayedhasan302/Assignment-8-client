"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { API_URL } from "@/lib/api";
import { formatEventDate } from "@/lib/date";
import { EventGridSkeleton } from "@/components/shared/Skeletons";

export default function UpcomingEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        // Backend MongoDB .limit(6) diye 6ta upcoming event ana
        const response = await fetch(`${API_URL}/events?limit=6`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }

        const data = await response.json();
        setEvents(data);
      } catch (err) {
        console.error("Homepage events error:", err);
        setError("Unable to load upcoming events right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <section className="bg-[#F7F5F0] px-5 py-20 dark:bg-[#101D32] sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-[#347C68]">
              Be a Part of Change
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
              Upcoming Events
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-[#667085] dark:text-[#B8C4D6]">
              Explore upcoming opportunities and find your next way to make a
              difference.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B94B55] hover:underline"
          >
            View All Events
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Loading Skeleton */}
        {loading && <EventGridSkeleton count={6} />}

        {/* Error State */}
        {!loading && error && (
          <p className="py-16 text-center text-sm font-medium text-[#B94B55]">
            {error}
          </p>
        )}

        {/* Event Cards */}
        {!loading && !error && events.length > 0 && (
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-[#344966] dark:bg-[#203653]"
              >
                <img
                  src={event.thumbnail}
                  alt={event.title}
                  className="h-52 w-full object-cover"
                />

                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full bg-[#347C68]/10 px-3 py-1 text-xs font-bold text-[#347C68] dark:text-[#6EC7AE]">
                    {event.category}
                  </span>

                  <h3 className="mt-4 text-lg font-bold text-[#172B4D] dark:text-white">
                    {event.title}
                  </h3>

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
                      View Details
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && events.length === 0 && (
          <p className="py-16 text-center text-[#667085] dark:text-[#B8C4D6]">
            No upcoming events available right now.
          </p>
        )}
      </div>
    </section>
  );
}
