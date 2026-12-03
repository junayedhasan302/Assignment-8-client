# Pashe Daran — Social Development Events Platform (Client)

**Tagline:** একসাথে, মানুষের পাশে। | Stand Together

**Pashe Daran** is a community-driven social development events platform built with Next.js (App Router) where users can discover, create, manage, join, and track local social service events.

- **Live Site URL:** https://pashe-daran.vercel.app
- **Client Repository:** https://github.com/junayedhasan302/Assignment-8-client
- **Server Repository:** https://github.com/junayedhasan302/Assignment-8-server

---

## Key Features

- **Upcoming Events Discovery & Filtering:** Browse upcoming community events sorted chronologically by nearest date, filter by category, and automatically exclude past events based on Bangladesh time (`Asia/Dhaka`).
- **Home Page Dynamic Showcase:** Features a rotating community-service hero banner (updates every 10 seconds and on refresh), static impact statistics, platform features, **6 nearest upcoming events** fetched via MongoDB `.limit(6)`, an impact photo gallery, and a real MongoDB-backed newsletter subscription section.
- **Authentication & Route Protection:** Powered by **Better Auth** with Email/Password registration & login, Google OAuth social login, session persistence across private route reloads, and automatic redirects for authenticated/unauthenticated states.
- **JWT-Protected Event Management:** Authenticated users can create events (future dates only), join or leave other users' events, view their joined events sorted by date, and edit or delete only their own created events with confirmation modals.
- **Full-System Light & Dark Theme Toggle:** Persistent light/dark mode switch across all pages, cards, modals, and navigation without hydration flashing.
- **Form Validation & Toast Notifications:** Client- and server-side validation on Registration, Login, Create Event, Update Event, Profile Update, and Newsletter forms with accessible toast notifications (zero browser `alert()`).
- **Optional Features Implemented:**
  - **Profile View & Update:** Authenticated users can view their profile, update their display name and profile picture, and change their password.
  - **Loading Skeletons:** Content-matching skeleton loaders across Home, Upcoming Events, Event Details, Create Event, Manage Events, Joined Events, and Profile pages.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, JavaScript)
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide React icons, Plus Jakarta Sans & Hind Siliguri fonts
- **Authentication Client:** Better Auth (`better-auth/react`, `jwtClient` plugin)
- **Backend & Database:** Express.js 5 + MongoDB (via `server-side`)

---

## Project Structure

```text
client-side/
├── public/images/                # Brand logos & favicon
└── src/
    ├── app/
    │   ├── create-event/         # Private: Create new event form
    │   ├── events/[id]/          # Public: Event details & loading skeleton
    │   ├── joined-events/        # Private: User's joined events & leave modal
    │   ├── login/                # Public: Email/password & Google sign-in
    │   ├── manage-events/        # Private: Edit & delete own events
    │   ├── profile/              # Private: View/update profile & password
    │   ├── register/             # Public: Registration with password rules
    │   ├── upcoming-events/      # Public: All upcoming events + category filter
    │   ├── globals.css
    │   ├── layout.js             # Root layout, fonts, theme init, ToastProvider
    │   └── page.js               # Home page (dynamic hero + sections)
    ├── components/
    │   ├── events/               # JoinEventButton
    │   ├── home/                 # Hero, HeroImageSlider, JoinCommunityButton, Features, UpcomingEvents, ImpactGallery, Newsletter
    │   └── shared/               # Navbar, Footer, ToastProvider, Skeletons
    ├── data/
    │   └── homeData.js           # Hero images, stats, gallery & developer links
    └── lib/
        ├── api.js                # Centralized NEXT_PUBLIC_API_URL & categories
        ├── auth-client.js        # Better Auth client & JWT token helper
        └── date.js               # Asia/Dhaka date validation & formatting
```

---

## Environment Variables

Create `client-side/.env.local` using `client-side/.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_PORTFOLIO_URL=https://junayed-hasan.vercel.app/
```

---

## Installation & Running Locally

### 1. Start the Backend (`server-side`)
```bash
cd server-side
npm install
cp .env.example .env
# Add your MongoDB URI, Better Auth secret, and optional Google OAuth credentials
npm run dev
```

### 2. Start the Frontend (`client-side`)
```bash
cd client-side
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Available Scripts

- `npm run dev` — Run Next.js development server
- `npm run build` — Build optimized production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint checks

---

## Developer

- **GitHub:** https://github.com/junayedhasan302
- **Portfolio:** https://junayed-hasan.vercel.app/
- **X:** https://x.com/junayed_jh
