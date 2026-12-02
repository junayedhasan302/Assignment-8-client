import Link from "next/link";

export const instant = false;

const events = [
  {
    id: "1",
    title: "Community Clean-up Drive",
    type: "Environment",
    location: "Dhaka, Bangladesh",
    date: "December 15, 2026",
    time: "9:00 AM - 12:00 PM",
    organizer: "Pashe Daran Community",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&q=85",
    description:
      "Join us for a community clean-up drive to make our neighborhoods cleaner and healthier. Together, we can reduce waste, raise awareness about environmental responsibility, and create a positive impact.",
  },
  {
    id: "2",
    title: "Winter Clothes Distribution",
    type: "Donation",
    location: "Mirpur, Dhaka",
    date: "December 18, 2026",
    time: "10:00 AM - 1:00 PM",
    organizer: "Pashe Daran Community",
    image:
      "https://images.unsplash.com/photo-1489493512598-d08130f49bea?w=1200&q=85",
    description:
      "Help us distribute warm clothes among underprivileged people during winter. Your participation can bring warmth, comfort, and hope to families who need support.",
  },
  {
    id: "3",
    title: "Free Education for Children",
    type: "Education",
    location: "Uttara, Dhaka",
    date: "December 20, 2026",
    time: "9:00 AM - 12:00 PM",
    organizer: "Pashe Daran Community",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=85",
    description:
      "Be a part of an educational initiative focused on helping children access learning opportunities. Volunteers will assist children with basic lessons and learning activities.",
  },
  {
    id: "4",
    title: "Tree Plantation Campaign",
    type: "Environment",
    location: "Savar, Dhaka",
    date: "December 22, 2026",
    time: "8:00 AM - 11:00 AM",
    organizer: "Pashe Daran Community",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=85",
    description:
      "Let's make our environment greener by planting trees together. Every tree we plant today contributes to a healthier and more sustainable tomorrow.",
  },
  {
    id: "5",
    title: "Blood Donation Campaign",
    type: "Healthcare",
    location: "Dhanmondi, Dhaka",
    date: "December 25, 2026",
    time: "10:00 AM - 2:00 PM",
    organizer: "Pashe Daran Community",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=1200&q=85",
    description:
      "Support our blood donation campaign and help raise awareness about the importance of voluntary blood donation. Every eligible donor can make a meaningful difference.",
  },
  {
    id: "6",
    title: "Food Distribution Program",
    type: "Donation",
    location: "Old Dhaka, Bangladesh",
    date: "December 28, 2026",
    time: "11:00 AM - 2:00 PM",
    organizer: "Pashe Daran Community",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&q=85",
    description:
      "Join our food distribution initiative to support people experiencing food insecurity. Together, we can share meals and spread kindness throughout the community.",
  },
];

export default async function EventDetailsPage({ params }) {
  const { id } = await params;

  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F7F5F0] px-5 text-center dark:bg-[#101D32]">
        <h1 className="text-3xl font-extrabold text-[#172B4D] dark:text-white">
          Event Not Found
        </h1>

        <p className="mt-3 text-[#667085] dark:text-[#B8C4D6]">
          Sorry, the event you are looking for does not exist.
        </p>

        <Link
          href="/upcoming-events"
          className="mt-6 rounded-lg bg-[#172B4D] px-6 py-3 text-sm font-bold text-white"
        >
          Browse Events
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-5 py-12 dark:bg-[#101D32] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/upcoming-events"
          className="text-sm font-bold text-[#347C68] hover:underline"
        >
          ← Back to Upcoming Events
        </Link>

        <div className="mt-8 overflow-hidden rounded-3xl border border-[#E6E1D8] bg-white dark:border-[#344966] dark:bg-[#203653]">
          <img
            src={event.image}
            alt={event.title}
            className="h-72 w-full object-cover sm:h-96"
          />

          <div className="p-6 sm:p-10">
            <span className="rounded-full bg-[#347C68]/10 px-4 py-2 text-xs font-bold text-[#347C68]">
              {event.type}
            </span>

            <h1 className="mt-5 text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
              {event.title}
            </h1>

            <p className="mt-5 max-w-3xl leading-8 text-[#667085] dark:text-[#B8C4D6]">
              {event.description}
            </p>

            <div className="mt-8 grid gap-5 rounded-2xl bg-[#F7F5F0] p-6 dark:bg-[#172B4D] sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#98A2B3]">
                  Date
                </p>

                <p className="mt-2 font-semibold text-[#172B4D] dark:text-white">
                  {event.date}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#98A2B3]">
                  Time
                </p>

                <p className="mt-2 font-semibold text-[#172B4D] dark:text-white">
                  {event.time}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#98A2B3]">
                  Location
                </p>

                <p className="mt-2 font-semibold text-[#172B4D] dark:text-white">
                  {event.location}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#98A2B3]">
                  Organized By
                </p>

                <p className="mt-2 font-semibold text-[#172B4D] dark:text-white">
                  {event.organizer}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-lg bg-[#B94B55] px-8 py-3.5 text-sm font-bold text-white opacity-60"
              >
                Join This Event (Coming Soon)
              </button>

              <p className="mt-3 text-xs text-[#98A2B3]">
                Event registration will be available after authentication is
                connected.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
