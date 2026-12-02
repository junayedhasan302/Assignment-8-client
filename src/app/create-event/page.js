"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CreateEventPage() {
  const [eventDate, setEventDate] = useState("");
  const [dateError, setDateError] = useState("");
  const [localToday, setLocalToday] = useState("");

  const categories = [
    "Environment",
    "Donation",
    "Education",
    "Healthcare",
    "Community Service",
    "Food Distribution",
    "Disaster Relief",
    "Animal Welfare",
    "Blood Donation",
    "Social Awareness",
  ];

  // Get today's date after component mounts
  useEffect(() => {
    const today = new Date();

    const formattedDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .split("T")[0];

    setLocalToday(formattedDate);
  }, []);

  // Validate event date
  const handleDateChange = (e) => {
    const selectedDate = e.target.value;

    setEventDate(selectedDate);

    if (selectedDate <= localToday) {
      setDateError("This event date has passed. Please choose a future date.");
    } else {
      setDateError("");
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-5 py-16 dark:bg-[#101D32] sm:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Back Link */}
        <Link
          href="/upcoming-events"
          className="text-sm font-semibold text-[#347C68] hover:underline"
        >
          ← Back to Events
        </Link>

        {/* Heading */}
        <div className="mt-7">
          <span className="text-sm font-bold uppercase tracking-widest text-[#347C68]">
            Make a Difference
          </span>

          <h1 className="mt-3 text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
            Create an Event
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#B8C4D6]">
            Organize a meaningful event and bring people together to create a
            positive impact in your community.
          </p>
        </div>

        {/* Event Form */}
        <div className="mt-10 rounded-3xl border border-[#E6E1D8] bg-white p-6 shadow-sm dark:border-[#344966] dark:bg-[#203653] sm:p-10">
          <form className="space-y-6">
            {/* Event Title */}
            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
              >
                Event Title
              </label>

              <input
                id="title"
                name="title"
                type="text"
                placeholder="Enter your event title"
                required
                className="w-full rounded-xl border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3.5 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] focus:ring-2 focus:ring-[#347C68]/10 dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
              >
                Event Description
              </label>

              <textarea
                id="description"
                name="description"
                rows={5}
                placeholder="Describe your event, its purpose and activities..."
                required
                className="w-full resize-y rounded-xl border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3.5 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] focus:ring-2 focus:ring-[#347C68]/10 dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
              />
            </div>

            {/* Category Dropdown */}
            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
              >
                Event Category
              </label>

              <div className="relative">
                <select
                  id="category"
                  name="category"
                  required
                  defaultValue=""
                  className="w-full cursor-pointer appearance-none rounded-xl border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3.5 pr-12 text-sm text-[#172B4D] outline-none transition hover:border-[#347C68] focus:border-[#347C68] focus:ring-2 focus:ring-[#347C68]/10 dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
                >
                  <option value="" disabled>
                    Choose an event category
                  </option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#347C68]">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m19 9-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Thumbnail URL */}
            <div>
              <label
                htmlFor="thumbnail"
                className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
              >
                Event Thumbnail URL
              </label>

              <input
                id="thumbnail"
                name="thumbnail"
                type="url"
                placeholder="https://example.com/event-image.jpg"
                required
                className="w-full rounded-xl border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3.5 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] focus:ring-2 focus:ring-[#347C68]/10 dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
              />

              <p className="mt-2 text-xs text-[#98A2B3]">
                Provide a publicly accessible image URL.
              </p>
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
              >
                Event Location
              </label>

              <input
                id="location"
                name="location"
                type="text"
                placeholder="Enter event location"
                required
                className="w-full rounded-xl border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3.5 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] focus:ring-2 focus:ring-[#347C68]/10 dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
              />
            </div>

            {/* Event Date */}
            <div>
              <label
                htmlFor="date"
                className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
              >
                Event Date
              </label>

              <input
                id="date"
                name="date"
                type="date"
                value={eventDate}
                onChange={handleDateChange}
                required
                min={localToday}
                aria-invalid={Boolean(dateError)}
                aria-describedby="date-message"
                className={`w-full rounded-xl border bg-[#F7F5F0] px-4 py-3.5 text-sm text-[#172B4D] outline-none transition focus:ring-2 dark:bg-[#172B4D] dark:text-white ${
                  dateError
                    ? "border-[#B94B55] focus:border-[#B94B55] focus:ring-[#B94B55]/10"
                    : "border-[#E6E1D8] focus:border-[#347C68] focus:ring-[#347C68]/10 dark:border-[#344966]"
                }`}
              />

              {dateError ? (
                <p
                  id="date-message"
                  className="mt-2 flex items-center gap-2 text-xs font-semibold text-[#B94B55]"
                >
                  <span>⚠</span>
                  {dateError}
                </p>
              ) : (
                <p id="date-message" className="mt-2 text-xs text-[#98A2B3]">
                  Please choose a date after today.
                </p>
              )}
            </div>

            {/* Creator Email */}
            <div>
              <label
                htmlFor="creatorEmail"
                className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
              >
                Creator Email
              </label>

              <input
                id="creatorEmail"
                name="creatorEmail"
                type="email"
                placeholder="Enter your email address"
                required
                className="w-full rounded-xl border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3.5 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] focus:ring-2 focus:ring-[#347C68]/10 dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
              />

              <p className="mt-2 text-xs text-[#98A2B3]">
                Later, this field will automatically use your logged-in account.
              </p>
            </div>

            {/* Submit Button */}
            <div className="border-t border-[#E6E1D8] pt-6 dark:border-[#344966]">
              <button
                type="submit"
                disabled={!eventDate || Boolean(dateError)}
                className="w-full rounded-xl bg-[#172B4D] py-3.5 text-sm font-bold text-white transition hover:bg-[#243D63] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Create Event
              </button>

              <p className="mt-4 text-center text-xs text-[#98A2B3]">
                By creating this event, you agree to promote a safe and
                welcoming community.
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
