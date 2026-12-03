# Pashe Daran — Social Development Events Platform

**Tagline:** একসাথে, মানুষের পাশে। | Stand Together

Pashe Daran is a community-driven social development events platform where people can discover upcoming volunteer initiatives, organize their own events, and join hands to make a positive impact.

**Live Site URL:** _Pending deployment_

## Main Features

- **Upcoming Events Discovery:** Browse upcoming community events filtered by category, sorted chronologically with past events automatically excluded.
- **Event Creation & Management:** Authenticated users can create, edit, and delete their own events with full frontend and backend validation.
- **Join & Leave Events:** Users can join or leave events created by others, with strict backend authorization preventing duplicate joins or self-joining.
- **Authentication & JWT Security:** Powered by Better Auth (Email/Password + Google OAuth support) with JWKS-verified JWT tokens protecting private APIs.
- **Light & Dark Theme:** Persistent system-wide light/dark mode toggle without hydration flashing.
- **Profile Management & Loading Skeletons:** Authenticated users can update their display name, profile photo, and password, with skeleton loading states across pages.

## Technologies Used

- **Frontend:** Next.js 16 (App Router), React 19, Tailwind CSS v4, Lucide React
- **Backend:** Express.js 5, Node.js
- **Database:** MongoDB
- **Authentication & Security:** Better Auth, `@better-auth/mongo-adapter`, `jose` (JWKS JWT verification)

## Project Structure

```text
Assignment-8/
├── client-side/
│   ├── public/images/
│   └── src/
│       ├── app/                # Next.js App Router pages
│       ├── components/         # Shared, home, and event components
│       └── lib/                # API config, auth client, date helpers
└── server-side/
    ├── middlewares/            # JWT verification middleware
    ├── auth.js                 # Better Auth configuration
    ├── db.js                   # MongoDB client & database instance
    └── index.js                # Express API routes & server startup
```

## Environment Variables

### Frontend (`client-side/.env.local`)
See `client-side/.env.example`:
- `NEXT_PUBLIC_API_URL` — Backend API base URL (default: `http://localhost:5000`)

### Backend (`server-side/.env`)
See `server-side/.env.example`:
- `PORT` — Server port (default: `5000`)
- `MONGODB_URI` — MongoDB connection string
- `BETTER_AUTH_SECRET` — Secret key for Better Auth
- `BETTER_AUTH_URL` — Backend base URL (`http://localhost:5000`)
- `CLIENT_URL` — Frontend origin for CORS and trustedOrigins (`http://localhost:3000`)
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — Optional Google OAuth credentials

## Installation & Running Locally

### 1. Run the Backend
```bash
cd server-side
npm install
cp .env.example .env
# Fill in your MongoDB URI and Better Auth secret in .env
npm run dev
```

### 2. Run the Frontend
```bash
cd client-side
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.
