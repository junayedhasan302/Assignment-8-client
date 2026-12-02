"use client";

import { useState } from "react";
import Link from "next/link";

const events = [
  {
    id: "1",
    title: "Community Clean-up Drive",
    type: "Environment",
    location: "Dhaka, Bangladesh",
    date: "December 15, 2026",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=85",
  },
  {
    id: "2",
    title: "Winter Clothes Distribution",
    type: "Donation",
    location: "Mirpur, Dhaka",
    date: "December 18, 2026",
    image:
      "https://images.unsplash.com/photo-1489493512598-d08130f49bea?w=800&q=85",
  },
  {
    id: "3",
    title: "Free Education for Children",
    type: "Education",
    location: "Uttara, Dhaka",
    date: "December 20, 2026",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=85",
  },
  {
    id: "4",
    title: "Tree Plantation Campaign",
    type: "Environment",
    location: "Savar, Dhaka",
    date: "December 22, 2026",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=85",
  },
  {
    id: "5",
    title: "Blood Donation Campaign",
    type: "Healthcare",
    location: "Dhanmondi, Dhaka",
    date: "December 25, 2026",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&q=85",
  },
  {
    id: "6",
    title: "Food Distribution Program",
    type: "Donation",
    location: "Old Dhaka, Bangladesh",
    date: "December 28, 2026",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=85",
  },
];

const categories = [
  "All",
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

export default function UpcomingEventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((event) => event.type === selectedCategory);

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-5 py-16 dark:bg-[#101D32] sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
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

        {/* Category Filters */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "bg-[#172B4D] text-white"
                  : "border border-[#E6E1D8] bg-white text-[#667085] hover:border-[#347C68] hover:text-[#347C68] dark:border-[#344966] dark:bg-[#203653] dark:text-[#B8C4D6]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Event Count */}
        <p className="mt-10 text-sm font-semibold text-[#667085] dark:text-[#B8C4D6]">
          Showing {filteredEvents.length} events
        </p>

        {/* Event Cards */}
        <div className="mt-5 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <article
              key={event.id}
              className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-[#344966] dark:bg-[#203653]"
            >
              <img
                src={event.image}
                alt={event.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <span className="rounded-full bg-[#347C68]/10 px-3 py-1 text-xs font-bold text-[#347C68]">
                  {event.type}
                </span>

                <h2 className="mt-4 text-xl font-bold text-[#172B4D] dark:text-white">
                  {event.title}
                </h2>

                <div className="mt-4 space-y-2 text-sm text-[#667085] dark:text-[#B8C4D6]">
                  <p>📍 {event.location}</p>
                  <p>📅 {event.date}</p>
                </div>

                <Link
                  href={`/events/${event.id}`}
                  className="mt-6 inline-block text-sm font-bold text-[#B94B55] hover:underline"
                >
                  View Details →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <div className="py-20 text-center">
            <h2 className="text-xl font-bold text-[#172B4D] dark:text-white">
              No Events Found
            </h2>
            <p className="mt-2 text-sm text-[#667085] dark:text-[#B8C4D6]">
              No events are currently available in this category.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
