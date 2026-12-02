"use client";

import { useState } from "react";
import Link from "next/link";

const sampleJoinedEvents = [
  {
    id: "1",
    title: "Tree Plantation Campaign",
    category: "Environment",
    date: "2027-01-15",
    location: "Dhaka University Campus",
    thumbnail:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800",
  },
  {
    id: "2",
    title: "Winter Clothes Distribution",
    category: "Donation",
    date: "2027-01-20",
    location: "Mirpur, Dhaka",
    thumbnail:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800",
  },
  {
    id: "3",
    title: "Free Education Workshop",
    category: "Education",
    date: "2027-02-05",
    location: "BUBT Campus, Dhaka",
    thumbnail:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
  },
];

export default function JoinedEventsPage() {
  const [events, setEvents] = useState(sampleJoinedEvents);
  const [leaveId, setLeaveId] = useState(null);

  const selectedEvent = events.find((event) => event.id === leaveId);

  const handleLeaveEvent = () => {
    setEvents(events.filter((event) => event.id !== leaveId));
    setLeaveId(null);
  };

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <section className="min-h-screen bg-[#F7F5F0] px-5 py-16 dark:bg-[#101D32]">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#347C68]">
              Your Activities
            </p>

            <h1 className="text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
              Joined Events
            </h1>

            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
              Keep track of the events you have joined.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="inline-flex w-fit items-center justify-center rounded-xl bg-[#172B4D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#347C68]"
          >
            Explore Events
          </Link>
        </div>

        {/* Event Count */}
        <div className="mb-8 rounded-2xl border border-[#E6E1D8] bg-white p-6 dark:border-[#30415B] dark:bg-[#172B4D]">
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Total Joined Events
          </p>

          <p className="mt-2 text-3xl font-extrabold text-[#347C68]">
            {events.length}
          </p>
        </div>

        {/* Joined Events List */}
        {events.length > 0 ? (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.id}
                className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-[#30415B] dark:bg-[#172B4D]"
              >
                <div className="relative h-52">
                  <img
                    src={event.thumbnail}
                    alt={event.title}
                    className="h-full w-full object-cover"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-[#347C68] px-3 py-1 text-xs font-bold text-white">
                    Joined
                  </span>
                </div>

                <div className="p-5">
                  <span className="rounded-full bg-[#D6AD55]/20 px-3 py-1 text-xs font-bold text-[#9A7528] dark:text-[#D6AD55]">
                    {event.category}
                  </span>

                  <h2 className="mt-4 text-xl font-bold text-[#172B4D] dark:text-white">
                    {event.title}
                  </h2>

                  <div className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-300">
                    <p>📅 {formatDate(event.date)}</p>
                    <p>📍 {event.location}</p>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Link
                      href={`/events/${event.id}`}
                      className="flex-1 rounded-xl border border-[#172B4D] px-3 py-3 text-center text-xs font-bold text-[#172B4D] transition hover:bg-[#172B4D] hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-[#172B4D]"
                    >
                      View Details
                    </Link>

                    <button
                      onClick={() => setLeaveId(event.id)}
                      className="flex-1 rounded-xl bg-[#B94B55] px-3 py-3 text-xs font-bold text-white transition hover:bg-[#963943]"
                    >
                      Leave Event
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-2xl border border-dashed border-[#D8D0C3] bg-white px-6 py-20 text-center dark:border-[#30415B] dark:bg-[#172B4D]">
            <div className="text-5xl">🤝</div>

            <h2 className="mt-5 text-2xl font-extrabold text-[#172B4D] dark:text-white">
              No Joined Events Yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm text-gray-500 dark:text-gray-300">
              You haven't joined any events yet. Explore upcoming events and
              find an opportunity to make a difference.
            </p>

            <Link
              href="/upcoming-events"
              className="mt-7 inline-flex rounded-xl bg-[#347C68] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#286653]"
            >
              Explore Upcoming Events
            </Link>
          </div>
        )}
      </div>

      {/* Leave Event Confirmation Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5">
          <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl dark:bg-[#172B4D]">
            <div className="text-4xl">⚠️</div>

            <h2 className="mt-4 text-xl font-extrabold text-[#172B4D] dark:text-white">
              Leave This Event?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
              Are you sure you want to leave{" "}
              <strong>{selectedEvent.title}</strong>? You can join again later
              if registration is still available.
            </p>

            <div className="mt-7 flex justify-end gap-3">
              <button
                onClick={() => setLeaveId(null)}
                className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-100 dark:border-gray-500 dark:text-white dark:hover:bg-[#30415B]"
              >
                Cancel
              </button>

              <button
                onClick={handleLeaveEvent}
                className="rounded-xl bg-[#B94B55] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#963943]"
              >
                Yes, Leave
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
