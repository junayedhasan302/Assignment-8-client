"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ManageEventsPage() {
  const [events, setEvents] = useState([
    {
      id: "1",
      title: "Community Tree Plantation",
      category: "Environment",
      date: "2027-01-15",
      location: "Dhaka, Bangladesh",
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
      title: "Free Healthcare Camp",
      category: "Healthcare",
      date: "2027-02-10",
      location: "Uttara, Dhaka",
      thumbnail:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
    },
  ]);

  const [deleteId, setDeleteId] = useState(null);
  const [today, setToday] = useState(null);

  // Get Today's Date After Component Mounts
  useEffect(() => {
    const currentDate = new Date();

    const formattedDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate(),
    );

    setToday(formattedDate);
  }, []);

  // Delete Event
  const handleDelete = (id) => {
    setEvents(events.filter((event) => event.id !== id));
    setDeleteId(null);
  };

  // Event Status
  const getEventStatus = (date) => {
    if (!today) {
      return "Upcoming";
    }

    const eventDate = new Date(`${date}T00:00:00`);

    return eventDate < today ? "Completed" : "Upcoming";
  };

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-5 py-16 dark:bg-[#101D32] sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-[#347C68]">
              Your Activities
            </span>

            <h1 className="mt-3 text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
              Manage Events
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#B8C4D6]">
              Manage the events you have created and keep your community
              activities organized.
            </p>
          </div>

          <Link
            href="/create-event"
            className="inline-flex items-center justify-center rounded-xl bg-[#172B4D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#243D63]"
          >
            + Create New Event
          </Link>
        </div>

        {/* Event Count */}
        <div className="mt-10 flex items-center justify-between rounded-2xl border border-[#E6E1D8] bg-white px-6 py-5 dark:border-[#344966] dark:bg-[#203653]">
          <div>
            <p className="text-sm font-semibold text-[#667085] dark:text-[#B8C4D6]">
              Total Created Events
            </p>

            <p className="mt-1 text-3xl font-extrabold text-[#172B4D] dark:text-white">
              {events.length}
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#347C68]/10 text-2xl">
            📅
          </div>
        </div>

        {/* Events List */}
        <div className="mt-8 space-y-5">
          {events.length > 0 ? (
            events.map((event) => {
              const status = getEventStatus(event.date);

              return (
                <div
                  key={event.id}
                  className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white transition hover:shadow-md dark:border-[#344966] dark:bg-[#203653]"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Thumbnail */}
                    <div className="h-52 w-full shrink-0 md:h-auto md:w-64">
                      <img
                        src={event.thumbnail}
                        alt={event.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Event Information */}
                    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="rounded-full bg-[#347C68]/10 px-3 py-1 text-xs font-bold text-[#347C68]">
                            {event.category}
                          </span>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              status === "Upcoming"
                                ? "bg-[#347C68]/10 text-[#347C68]"
                                : "bg-[#D6AD55]/15 text-[#9A762D]"
                            }`}
                          >
                            {status}
                          </span>
                        </div>

                        <h2 className="mt-4 text-xl font-bold text-[#172B4D] dark:text-white">
                          {event.title}
                        </h2>

                        <div className="mt-3 space-y-2 text-sm text-[#667085] dark:text-[#B8C4D6]">
                          <p>📅 {event.date}</p>
                          <p>📍 {event.location}</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-3 border-t border-[#E6E1D8] pt-5 dark:border-[#344966]">
                        <button
                          type="button"
                          onClick={() =>
                            alert("Edit functionality will be added later.")
                          }
                          className="rounded-lg border border-[#496B9A] px-5 py-2.5 text-sm font-bold text-[#496B9A] transition hover:bg-[#496B9A] hover:text-white"
                        >
                          Edit Event
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteId(event.id)}
                          className="rounded-lg border border-[#B94B55] px-5 py-2.5 text-sm font-bold text-[#B94B55] transition hover:bg-[#B94B55] hover:text-white"
                        >
                          Delete Event
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            /* Empty State */
            <div className="rounded-3xl border border-dashed border-[#D8E0EA] bg-white px-6 py-16 text-center dark:border-[#344966] dark:bg-[#203653]">
              <div className="text-5xl">📅</div>

              <h2 className="mt-5 text-xl font-bold text-[#172B4D] dark:text-white">
                No Events Found
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#667085] dark:text-[#B8C4D6]">
                You haven't created any events yet. Start organizing an event
                and bring your community together.
              </p>

              <Link
                href="/create-event"
                className="mt-7 inline-flex rounded-xl bg-[#172B4D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#243D63]"
              >
                Create Your First Event
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5">
          <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-xl dark:bg-[#203653]">
            <div className="text-3xl">⚠️</div>

            <h2 className="mt-4 text-xl font-bold text-[#172B4D] dark:text-white">
              Delete This Event?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#667085] dark:text-[#B8C4D6]">
              Are you sure you want to delete this event? This action cannot be
              undone.
            </p>

            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-lg border border-[#E6E1D8] px-5 py-2.5 text-sm font-bold text-[#667085] transition hover:bg-[#F7F5F0] dark:border-[#344966] dark:text-white dark:hover:bg-[#172B4D]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => handleDelete(deleteId)}
                className="rounded-lg bg-[#B94B55] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#a63e48]"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
