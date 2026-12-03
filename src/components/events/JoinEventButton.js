"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { getAuthToken, useSession } from "@/lib/auth-client";
import { API_URL } from "@/lib/api";
import { useToast } from "@/components/shared/ToastProvider";

export default function JoinEventButton({ eventId, creatorEmail }) {
  const toast = useToast();
  const { data: session, isPending } = useSession();

  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const userEmail = session?.user?.email;
  const isCreator = Boolean(userEmail && userEmail === creatorEmail);

  // User ei event e join korse kina check
  useEffect(() => {
    const checkJoinedStatus = async () => {
      if (isPending) return;

      if (!userEmail || isCreator) {
        setJoined(false);
        setLoading(false);
        return;
      }

      try {
        const token = await getAuthToken();

        if (!token) {
          setLoading(false);
          return;
        }

        const response = await fetch(`${API_URL}/joined-events`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to check joined status");
        }

        const events = await response.json();
        setJoined(events.some((event) => event._id?.toString() === eventId));
      } catch (error) {
        console.error("Join status error:", error);
      } finally {
        setLoading(false);
      }
    };

    checkJoinedStatus();
  }, [eventId, userEmail, isPending, isCreator]);

  const handleJoin = async () => {
    setActionLoading(true);

    try {
      const token = await getAuthToken();

      if (!token) {
        toast.error("Please login first.");
        return;
      }

      const response = await fetch(`${API_URL}/events/${eventId}/join`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not join this event.");
      }

      setJoined(true);
      toast.success("You have successfully joined this event.");
    } catch (error) {
      toast.error(error.message || "Could not join this event.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleLeave = async () => {
    setActionLoading(true);

    try {
      const token = await getAuthToken();

      if (!token) {
        toast.error("Please login first.");
        return;
      }

      const response = await fetch(`${API_URL}/events/${eventId}/join`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not leave this event.");
      }

      setJoined(false);
      toast.info("You have left this event.");
    } catch (error) {
      toast.error(error.message || "Could not leave this event.");
    } finally {
      setActionLoading(false);
    }
  };

  if (isPending || loading) {
    return (
      <div className="h-12 w-36 animate-pulse rounded-lg bg-[#E6E1D8] dark:bg-[#222B3B]" />
    );
  }

  if (isCreator) {
    return (
      <p className="inline-flex items-center gap-2 rounded-lg bg-[#496B9A]/10 px-5 py-3 text-sm font-semibold text-[#496B9A] dark:text-[#8FB0DE]">
        Your Event — You created this event.
      </p>
    );
  }

  if (!session) {
    return (
      <Link
        href="/login"
        className="inline-block rounded-lg bg-[#B94B55] px-6 py-3 font-semibold text-white transition hover:bg-[#a33e48]"
      >
        Login to Join
      </Link>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {joined ? (
        <>
          <span className="inline-flex items-center gap-2 rounded-lg bg-[#347C68]/10 px-4 py-3 text-sm font-semibold text-[#347C68] dark:text-[#6EC7AE]">
            <CheckCircle2 size={18} />
            Already Joined
          </span>
          <button
            type="button"
            onClick={handleLeave}
            disabled={actionLoading}
            className="rounded-lg border border-[#B94B55] px-6 py-3 font-semibold text-[#B94B55] transition hover:bg-[#B94B55] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {actionLoading ? "Please wait..." : "Leave Event"}
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={handleJoin}
          disabled={actionLoading}
          className="rounded-lg bg-[#B94B55] px-6 py-3 font-semibold text-white transition hover:bg-[#a33e48] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {actionLoading ? "Please wait..." : "Join Event"}
        </button>
      )}
    </div>
  );
}
