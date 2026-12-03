"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  LogOut,
  Users,
} from "lucide-react";
import { getAuthToken, useSession } from "@/lib/auth-client";
import { API_URL } from "@/lib/api";
import { formatEventDate } from "@/lib/date";
import { useToast } from "@/components/shared/ToastProvider";
import { EventGridSkeleton } from "@/components/shared/Skeletons";

export default function JoinedEventsPage() {
  const router = useRouter();
  const toast = useToast();
  const { data: session, isPending } = useSession();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [leavingId, setLeavingId] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  useEffect(() => {
    if (isPending) return;

    const fetchJoinedEvents = async () => {
      if (!session?.user) {
        setEvents([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const token = await getAuthToken();
        if (!token) {
          throw new Error("Authentication token not found.");
        }

        // Shudhu logged in user er joined events ana
        const response = await fetch(`${API_URL}/joined-events`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load joined events.");
        }

        setEvents(data);
      } catch (err) {
        console.error("Joined Events Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJoinedEvents();
  }, [session, isPending]);

  const handleLeaveEvent = async () => {
    if (!leavingId) return;

    try {
      setProcessing(true);
      setError("");

      const token = await getAuthToken();
      if (!token) {
        throw new Error("Authentication token not found.");
      }

      const response = await fetch(`${API_URL}/events/${leavingId}/join`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to leave this event.");
      }

      setEvents((previousEvents) =>
        previousEvents.filter((event) => event._id !== leavingId),
      );

      setLeavingId(null);
      toast.info("You have left the event.");
    } catch (err) {
      console.error("Leave Event Error:", err);
      toast.error(err.message || "Failed to leave this event.");
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  if (isPending || !session?.user) {
    return (
      <main className="min-h-screen bg-[#F7F5F0] px-5 py-12 dark:bg-[#12161F] sm:px-8">
        <div className="mx-auto max-w-6xl">
          <EventGridSkeleton count={3} columns="md:grid-cols-2 lg:grid-cols-3" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-5 py-12 dark:bg-[#12161F] sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#347C68]">
              Your Activities
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
              Joined Events
            </h1>

            <p className="mt-3 text-sm text-[#667085] dark:text-[#CBD5E1]">
              Keep track of the events you have joined.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="inline-flex items-center gap-2 rounded-lg bg-[#172B4D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#29466F]"
          >
            Explore Events
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Total Joined Events */}
        <div className="mt-8 rounded-2xl border border-[#E6E1D8] bg-white p-6 dark:border-[#2E3A4E] dark:bg-[#19202C]">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#347C68]/10 text-[#347C68]">
              <Users size={24} />
            </div>

            <div>
              <p className="text-sm font-medium text-[#667085] dark:text-[#CBD5E1]">
                Total Joined Events
              </p>

              <p className="mt-1 text-3xl font-extrabold text-[#172B4D] dark:text-white">
                {events.length}
              </p>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 rounded-xl border border-[#B94B55]/20 bg-[#B94B55]/10 p-4 text-sm text-[#B94B55]">
            {error}
          </div>
        )}

        {loading ? (
          <EventGridSkeleton count={3} columns="md:grid-cols-2 lg:grid-cols-3" />
        ) : events.length === 0 ? (
          /* Empty State */
          <div className="mt-8 rounded-2xl border border-dashed border-[#D8E0EA] bg-white px-6 py-16 text-center dark:border-[#2E3A4E] dark:bg-[#19202C]">
            <Users size={40} className="mx-auto text-[#98A2B3]" />

            <h2 className="mt-5 text-xl font-bold text-[#172B4D] dark:text-white">
              No Joined Events Yet
            </h2>

            <p className="mt-2 text-sm text-[#667085] dark:text-[#CBD5E1]">
              You haven&apos;t joined any events. Explore upcoming events and
              participate.
            </p>

            <Link
              href="/upcoming-events"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#B94B55] px-6 py-3 text-sm font-bold text-white"
            >
              Explore Events
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          /* Joined Events List */
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white dark:border-[#2E3A4E] dark:bg-[#19202C]"
              >
                <div className="relative">
                  <img
                    src={event.thumbnail}
                    alt={event.title}
                    className="h-52 w-full object-cover"
                  />

                  <span className="absolute right-4 top-4 rounded-full bg-[#347C68] px-3 py-1.5 text-xs font-bold text-white">
                    Joined
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="w-fit rounded-full bg-[#347C68]/10 px-3 py-1.5 text-xs font-bold text-[#347C68] dark:text-[#6EC7AE]">
                    {event.category}
                  </span>

                  <h2 className="mt-4 text-xl font-extrabold text-[#172B4D] dark:text-white">
                    {event.title}
                  </h2>

                  <div className="mt-4 space-y-3 text-sm text-[#667085] dark:text-[#CBD5E1]">
                    <p className="flex items-center gap-2">
                      <CalendarDays
                        size={16}
                        className="shrink-0 text-[#B94B55]"
                      />
                      {formatEventDate(event.date)}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin size={16} className="shrink-0 text-[#347C68]" />
                      {event.location}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E6E1D8] pt-5 dark:border-[#2E3A4E]">
                    <Link
                      href={`/events/${event._id}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-[#347C68] hover:underline"
                    >
                      View Details
                      <ArrowRight size={15} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setLeavingId(event._id)}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#B94B55] px-3 py-2 text-sm font-bold text-[#B94B55] transition hover:bg-[#B94B55] hover:text-white"
                    >
                      <LogOut size={15} />
                      Leave Event
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Leave Confirmation Modal */}
      {leavingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5">
          <div className="w-full max-w-md rounded-2xl border border-[#E6E1D8] bg-white p-6 dark:border-[#2E3A4E] dark:bg-[#19202C]">
            <h2 className="text-xl font-extrabold text-[#172B4D] dark:text-white">
              Leave This Event?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#667085] dark:text-[#CBD5E1]">
              Are you sure you want to leave this event? You can join again
              later.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setLeavingId(null)}
                disabled={processing}
                className="rounded-lg border border-[#D8E0EA] px-5 py-2.5 text-sm font-bold text-[#667085] dark:border-[#496B9A] dark:text-white"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLeaveEvent}
                disabled={processing}
                className="rounded-lg bg-[#B94B55] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50"
              >
                {processing ? "Leaving..." : "Yes, Leave"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
