"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getAuthToken, useSession } from "@/lib/auth-client";
import { API_URL } from "@/lib/api";
import { getTodayDhakaDate, isValidFutureDate } from "@/lib/date";
import { useToast } from "@/components/shared/ToastProvider";
import { FormSkeleton } from "@/components/shared/Skeletons";
import {
  ArrowLeft,
  Leaf,
  HandHeart,
  GraduationCap,
  HeartPulse,
  Users,
  Utensils,
  House,
  PawPrint,
  Droplet,
  Megaphone,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

const categories = [
  { name: "Environment", icon: Leaf },
  { name: "Donation", icon: HandHeart },
  { name: "Education", icon: GraduationCap },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Community Service", icon: Users },
  { name: "Food Distribution", icon: Utensils },
  { name: "Disaster Relief", icon: House },
  { name: "Animal Welfare", icon: PawPrint },
  { name: "Blood Donation", icon: Droplet },
  { name: "Social Awareness", icon: Megaphone },
];

function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function CreateEventPage() {
  const router = useRouter();
  const toast = useToast();
  const { data: session, isPending } = useSession();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const localToday = getTodayDhakaDate();
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Private route protection
  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  const clearError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleDateChange = (e) => {
    const date = e.target.value;
    setEventDate(date);

    if (date && !isValidFutureDate(date)) {
      setFieldErrors((prev) => ({
        ...prev,
        date: "Event date must be a future date (after today).",
      }));
    } else {
      clearError("date");
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!title.trim()) errors.title = "Event title is required.";
    if (!description.trim())
      errors.description = "Event description is required.";
    if (!selectedCategory) errors.category = "Please select an event category.";
    if (!thumbnail.trim()) {
      errors.thumbnail = "Thumbnail URL is required.";
    } else if (!isValidHttpUrl(thumbnail.trim())) {
      errors.thumbnail = "Please enter a valid HTTP or HTTPS image URL.";
    }
    if (!location.trim()) errors.location = "Event location is required.";
    if (!eventDate) {
      errors.date = "Event date is required.";
    } else if (!isValidFutureDate(eventDate)) {
      errors.date = "Event date must be a valid future date.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!session?.user) {
      toast.error("Please login before creating an event.");
      router.push("/login");
      return;
    }

    if (!validateForm()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    try {
      setLoading(true);

      // JWT token niye backend e event pathano
      const token = await getAuthToken();
      if (!token) {
        throw new Error(
          "Unable to get authentication token. Please login again.",
        );
      }

      const eventData = {
        title: title.trim(),
        description: description.trim(),
        category: selectedCategory,
        thumbnail: thumbnail.trim(),
        location: location.trim(),
        date: eventDate,
      };

      const response = await fetch(`${API_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(eventData),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.errors) {
          setFieldErrors(result.errors);
        }
        throw new Error(result.message || "Failed to create event.");
      }

      toast.success("Event created successfully!");
      router.push("/upcoming-events");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] px-3.5 py-3 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] focus:ring-2 focus:ring-[#347C68]/10 dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-white";

  const labelClass =
    "mb-1.5 block text-sm font-semibold text-[#172B4D] dark:text-white";

  if (isPending || !session?.user) {
    return (
      <main className="min-h-screen bg-[#F7F5F0] px-4 py-8 dark:bg-[#12161F] sm:px-6">
        <FormSkeleton />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-4 py-8 dark:bg-[#12161F] sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/upcoming-events"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#347C68] hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Events
        </Link>

        <div className="mb-6 mt-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#347C68]">
            Make a Difference
          </p>

          <h1 className="mt-1 text-3xl font-extrabold text-[#172B4D] dark:text-white">
            Create an Event
          </h1>

          <p className="mt-2 text-sm text-[#667085] dark:text-[#CBD5E1]">
            Organize an event and bring your community together.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6E1D8] bg-white p-5 shadow-sm dark:border-[#2E3A4E] dark:bg-[#19202C] sm:p-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="title" className={labelClass}>
                Event Title
              </label>
              <input
                id="title"
                name="title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  clearError("title");
                }}
                placeholder="Enter your event title"
                required
                className={inputClass}
              />
              {fieldErrors.title && (
                <p className="mt-1.5 text-xs font-medium text-[#B94B55]">
                  {fieldErrors.title}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="description" className={labelClass}>
                Event Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  clearError("description");
                }}
                placeholder="Describe your event and its purpose..."
                required
                className={`${inputClass} resize-y`}
              />
              {fieldErrors.description && (
                <p className="mt-1.5 text-xs font-medium text-[#B94B55]">
                  {fieldErrors.description}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Event Category</label>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {categories.map(({ name, icon: Icon }) => {
                  const selected = selectedCategory === name;

                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(name);
                        clearError("category");
                      }}
                      aria-pressed={selected}
                      className={`flex min-w-0 items-center justify-center gap-1.5 rounded-lg border px-2 py-2.5 text-center text-xs font-semibold transition ${
                        selected
                          ? "border-[#347C68] bg-[#347C68] text-white"
                          : "border-[#E6E1D8] bg-[#F7F5F0] text-[#172B4D] hover:border-[#347C68] dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-gray-200"
                      }`}
                    >
                      <Icon size={15} className="shrink-0" />
                      <span className="truncate">{name}</span>
                    </button>
                  );
                })}
              </div>
              {fieldErrors.category && (
                <p className="mt-1.5 text-xs font-medium text-[#B94B55]">
                  {fieldErrors.category}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="thumbnail" className={labelClass}>
                Event Thumbnail URL
              </label>
              <input
                id="thumbnail"
                name="thumbnail"
                type="url"
                value={thumbnail}
                onChange={(e) => {
                  setThumbnail(e.target.value);
                  clearError("thumbnail");
                }}
                placeholder="https://example.com/event-image.jpg"
                required
                className={inputClass}
              />
              {fieldErrors.thumbnail ? (
                <p className="mt-1.5 text-xs font-medium text-[#B94B55]">
                  {fieldErrors.thumbnail}
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-gray-400">
                  Provide a publicly accessible HTTP or HTTPS image URL.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="location" className={labelClass}>
                Event Location
              </label>
              <input
                id="location"
                name="location"
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  clearError("location");
                }}
                placeholder="Enter event location"
                required
                className={inputClass}
              />
              {fieldErrors.location && (
                <p className="mt-1.5 text-xs font-medium text-[#B94B55]">
                  {fieldErrors.location}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="date" className={labelClass}>
                Event Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={eventDate}
                onChange={handleDateChange}
                min={localToday}
                required
                aria-invalid={Boolean(fieldErrors.date)}
                aria-describedby="date-message"
                className={inputClass}
              />

              {fieldErrors.date ? (
                <p
                  id="date-message"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B94B55]"
                >
                  <AlertCircle size={14} />
                  {fieldErrors.date}
                </p>
              ) : (
                <p id="date-message" className="mt-1.5 text-xs text-gray-400">
                  Choose a future date (after today).
                </p>
              )}
            </div>

            <div className="rounded-lg bg-[#F7F5F0] px-3.5 py-3 text-sm text-[#667085] dark:bg-[#222B3B] dark:text-gray-300">
              <span className="font-semibold">Creator:</span>{" "}
              {session.user.email}
            </div>

            <div className="border-t border-[#E6E1D8] pt-4 dark:border-[#2E3A4E]">
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B4D] py-3 text-sm font-bold text-white transition hover:bg-[#243D63] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Creating Event..." : "Create Event"}
                {!loading && <ChevronRight size={17} />}
              </button>

              <p className="mt-3 text-center text-xs text-gray-400">
                Help create a safe and welcoming community.
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
