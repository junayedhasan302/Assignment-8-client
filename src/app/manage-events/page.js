"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { getAuthToken, useSession } from "@/lib/auth-client";
import { API_URL, EVENT_CATEGORIES } from "@/lib/api";
import {
  formatEventDate,
  getTodayDhakaDate,
  isPastEventDate,
  isValidFutureDate,
} from "@/lib/date";
import { useToast } from "@/components/shared/ToastProvider";
import { EventGridSkeleton } from "@/components/shared/Skeletons";

const initialForm = {
  title: "",
  description: "",
  category: "",
  thumbnail: "",
  location: "",
  date: "",
};

function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function ManageEventsPage() {
  const router = useRouter();
  const toast = useToast();
  const { data: session, isPending } = useSession();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingEvent, setEditingEvent] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const [deletingEvent, setDeletingEvent] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const userEmail = session?.user?.email;

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  useEffect(() => {
    if (isPending) return;

    const loadMyEvents = async () => {
      if (!userEmail) {
        setEvents([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const token = await getAuthToken();
        if (!token) {
          throw new Error(
            "Authentication token not found. Please login again.",
          );
        }

        // Creator er sob event token diye ana
      const response = await fetch(`${API_URL}/my-events`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load your events.");
        }

        setEvents(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    loadMyEvents();
  }, [userEmail, isPending]);

  const openEditModal = (event) => {
    setEditingEvent(event);
    setFieldErrors({});
    setForm({
      title: event.title || "",
      description: event.description || "",
      category: event.category || "",
      thumbnail: event.thumbnail || "",
      location: event.location || "",
      date: event.date ? String(event.date).slice(0, 10) : "",
    });
  };

  const closeEditModal = () => {
    if (saving) return;
    setEditingEvent(null);
    setForm(initialForm);
    setFieldErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateEditForm = () => {
    const errors = {};

    if (!form.title.trim()) errors.title = "Event title is required.";
    if (!form.description.trim())
      errors.description = "Description is required.";
    if (!form.category.trim()) errors.category = "Category is required.";
    if (!form.thumbnail.trim()) {
      errors.thumbnail = "Thumbnail URL is required.";
    } else if (!isValidHttpUrl(form.thumbnail.trim())) {
      errors.thumbnail = "Please enter a valid HTTP or HTTPS image URL.";
    }
    if (!form.location.trim()) errors.location = "Location is required.";
    if (!form.date) {
      errors.date = "Event date is required.";
    } else if (!isValidFutureDate(form.date)) {
      errors.date = "Event date must be a valid future date.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingEvent) return;

    if (!validateEditForm()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    try {
      setSaving(true);

      const token = await getAuthToken();
      if (!token) {
        throw new Error("Please login again.");
      }

      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category.trim(),
        thumbnail: form.thumbnail.trim(),
        location: form.location.trim(),
        date: form.date,
      };

      const response = await fetch(`${API_URL}/events/${editingEvent._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) setFieldErrors(data.errors);
        throw new Error(data.message || "Could not update the event.");
      }

      setEvents((previous) =>
        previous.map((event) =>
          event._id === editingEvent._id ? { ...event, ...payload } : event,
        ),
      );

      setEditingEvent(null);
      setForm(initialForm);
      setFieldErrors({});
      toast.success("Event updated successfully.");
    } catch (err) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingEvent) return;

    try {
      setDeleting(true);

      const token = await getAuthToken();
      if (!token) {
        throw new Error("Please login again.");
      }

      const response = await fetch(`${API_URL}/events/${deletingEvent._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete the event.");
      }

      setEvents((previous) =>
        previous.filter((event) => event._id !== deletingEvent._id),
      );

      setDeletingEvent(null);
      toast.success("Event deleted successfully.");
    } catch (err) {
      toast.error(err.message || "Something went wrong.");
      setDeletingEvent(null);
    } finally {
      setDeleting(false);
    }
  };

  if (isPending || !session?.user) {
    return (
      <main className="min-h-screen bg-[#F7F5F0] px-4 py-10 dark:bg-[#12161F]">
        <div className="mx-auto max-w-6xl">
          <EventGridSkeleton count={4} columns="md:grid-cols-2" />
        </div>
      </main>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#172B4D] outline-none focus:border-[#496B9A] dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-white";

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-4 py-10 text-[#172B4D] dark:bg-[#12161F] dark:text-[#F8FAFC]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#172B4D] dark:text-white">
              Manage Events
            </h1>
            <p className="mt-2 text-[#667085] dark:text-[#CBD5E1]">
              Manage the events you have created.
            </p>
          </div>

          <Link
            href="/create-event"
            className="rounded-lg bg-[#B94B55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a33e48]"
          >
            Create New Event
          </Link>
        </div>

        <div className="mb-6 rounded-xl border border-[#E6E1D8] bg-white p-5 dark:border-[#2E3A4E] dark:bg-[#19202C]">
          <p className="text-sm text-[#667085] dark:text-[#CBD5E1]">
            Your Created Events
          </p>
          <p className="mt-1 text-3xl font-bold text-[#172B4D] dark:text-white">
            {events.length}
          </p>
        </div>

        {error && (
          <p className="mb-5 rounded-lg border border-[#B94B55]/20 bg-[#B94B55]/10 p-4 text-sm text-[#B94B55]">
            {error}
          </p>
        )}

        {loading ? (
          <EventGridSkeleton count={4} columns="md:grid-cols-2" />
        ) : events.length === 0 ? (
          <div className="rounded-2xl border border-[#E6E1D8] bg-white px-5 py-16 text-center dark:border-[#2E3A4E] dark:bg-[#19202C]">
            <h2 className="text-xl font-bold text-[#172B4D] dark:text-white">
              No Events Yet
            </h2>
            <p className="mt-2 text-[#667085] dark:text-[#CBD5E1]">
              You have not created any events.
            </p>
            <Link
              href="/create-event"
              className="mt-6 inline-block rounded-lg bg-[#B94B55] px-6 py-3 text-sm font-semibold text-white"
            >
              Create Your First Event
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {events.map((event) => {
              const isPast = isPastEventDate(event.date);

              return (
                <article
                  key={event._id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white shadow-sm dark:border-[#2E3A4E] dark:bg-[#19202C]"
                >
                  {event.thumbnail && (
                    <img
                      src={event.thumbnail}
                      alt={event.title}
                      className="h-52 w-full object-cover"
                    />
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {event.category && (
                        <span className="rounded-full bg-[#F7F5F0] px-3 py-1 text-xs font-semibold text-[#B94B55] dark:bg-[#222B3B] dark:text-[#E58A92]">
                          {event.category}
                        </span>
                      )}

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isPast
                            ? "bg-gray-100 text-gray-600 dark:bg-[#222B3B] dark:text-gray-400"
                            : "bg-[#347C68]/10 text-[#347C68] dark:text-[#6EC7AE]"
                        }`}
                      >
                        {isPast ? "Past Event" : "Upcoming"}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold text-[#172B4D] dark:text-white">
                      {event.title}
                    </h2>

                    <div className="mt-4 space-y-2 text-sm text-[#667085] dark:text-[#CBD5E1]">
                      <p className="flex items-center gap-2">
                        <CalendarDays size={17} className="text-[#B94B55]" />
                        {formatEventDate(event.date)}
                      </p>

                      <p className="flex items-center gap-2">
                        <MapPin size={17} className="text-[#347C68]" />
                        {event.location || "Location not specified"}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap gap-3 pt-5">
                      <button
                        type="button"
                        onClick={() => openEditModal(event)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#496B9A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3c5b86]"
                      >
                        <Pencil size={16} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeletingEvent(event)}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#B94B55] px-4 py-2.5 text-sm font-semibold text-[#B94B55] transition hover:bg-[#B94B55] hover:text-white"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Event Modal */}
      {editingEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl border border-[#E6E1D8] bg-white p-6 shadow-xl dark:border-[#2E3A4E] dark:bg-[#19202C]">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#172B4D] dark:text-white">
                Edit Event
              </h2>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={saving}
                className="rounded-full p-2 text-[#667085] hover:bg-[#F7F5F0] dark:text-[#CBD5E1] dark:hover:bg-[#172B4D]"
                aria-label="Close edit form"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleUpdate} noValidate className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-semibold text-[#172B4D] dark:text-white">
                  Event Title
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleInputChange}
                  required
                  className={inputClass}
                />
                {fieldErrors.title && (
                  <p className="mt-1 text-xs font-medium text-[#B94B55]">
                    {fieldErrors.title}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-[#172B4D] dark:text-white">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className={inputClass}
                />
                {fieldErrors.description && (
                  <p className="mt-1 text-xs font-medium text-[#B94B55]">
                    {fieldErrors.description}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-[#172B4D] dark:text-white">
                    Category
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleInputChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Select Category</option>
                    {EVENT_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.category && (
                    <p className="mt-1 text-xs font-medium text-[#B94B55]">
                      {fieldErrors.category}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold text-[#172B4D] dark:text-white">
                    Event Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    min={getTodayDhakaDate()}
                    onChange={handleInputChange}
                    required
                    className={inputClass}
                  />
                  {fieldErrors.date && (
                    <p className="mt-1 text-xs font-medium text-[#B94B55]">
                      {fieldErrors.date}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-[#172B4D] dark:text-white">
                  Thumbnail URL
                </label>
                <input
                  type="url"
                  name="thumbnail"
                  value={form.thumbnail}
                  onChange={handleInputChange}
                  required
                  className={inputClass}
                />
                {fieldErrors.thumbnail && (
                  <p className="mt-1 text-xs font-medium text-[#B94B55]">
                    {fieldErrors.thumbnail}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-[#172B4D] dark:text-white">
                  Location
                </label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleInputChange}
                  required
                  className={inputClass}
                />
                {fieldErrors.location && (
                  <p className="mt-1 text-xs font-medium text-[#B94B55]">
                    {fieldErrors.location}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={saving}
                  className="rounded-lg border border-[#E6E1D8] px-5 py-3 text-sm font-semibold text-[#667085] dark:border-[#2E3A4E] dark:text-[#CBD5E1]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#B94B55] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E6E1D8] bg-white p-6 shadow-xl dark:border-[#2E3A4E] dark:bg-[#19202C]">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-full bg-[#B94B55]/10 p-3 text-[#B94B55]">
                <AlertTriangle size={24} />
              </div>
              <h2 className="text-xl font-bold text-[#172B4D] dark:text-white">
                Delete Event?
              </h2>
            </div>

            <p className="mb-6 text-sm text-[#667085] dark:text-[#CBD5E1]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#172B4D] dark:text-white">
                {deletingEvent.title}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingEvent(null)}
                disabled={deleting}
                className="rounded-lg border border-[#E6E1D8] px-5 py-2.5 text-sm font-semibold text-[#667085] dark:border-[#2E3A4E] dark:text-[#CBD5E1]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-lg bg-[#B94B55] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
