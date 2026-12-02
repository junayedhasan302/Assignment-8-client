"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";

export default function ProfilePage() {
  const { data: session, isPending } = useSession();

  const authUser = session?.user;

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [updatedName, setUpdatedName] = useState("");

  // Get the real user information
  const user = {
    name: updatedName || authUser?.name || "User",
    email: authUser?.email || "",
    photoURL: authUser?.image || "https://i.pravatar.cc/300",
    joinedEvents: 0,
    createdEvents: 0,
  };

  // Update edit input when user information loads
  useEffect(() => {
    if (authUser?.name) {
      setEditName(authUser.name);
    }
  }, [authUser?.name]);

  const handleSave = () => {
    setUpdatedName(editName.trim());
    setIsEditing(false);
  };

  // Loading State
  if (isPending) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#F7F5F0] dark:bg-[#101D32]">
        <p className="font-semibold text-[#172B4D] dark:text-white">
          Loading Profile...
        </p>
      </section>
    );
  }

  // Not Logged In
  if (!authUser) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F7F5F0] px-5 dark:bg-[#101D32]">
        <h1 className="text-2xl font-extrabold text-[#172B4D] dark:text-white">
          Please Login First
        </h1>

        <Link
          href="/login"
          className="rounded-lg bg-[#B94B55] px-6 py-3 text-sm font-bold text-white"
        >
          Go to Login
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F7F5F0] px-5 py-16 dark:bg-[#101D32]">
      <div className="mx-auto max-w-5xl">
        {/* Page Heading */}
        <div className="mb-10">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#347C68]">
            Account Settings
          </p>

          <h1 className="text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
            Manage your personal information and activities.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white shadow-sm dark:border-[#30415B] dark:bg-[#172B4D]">
          {/* Profile Cover */}
          <div className="h-40 bg-gradient-to-r from-[#172B4D] via-[#496B9A] to-[#347C68]" />

          <div className="px-6 pb-8 sm:px-10">
            {/* Profile Image and Name */}
            <div className="-mt-16 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
                <img
                  src={user.photoURL}
                  alt={user.name}
                  className="h-32 w-32 rounded-2xl border-4 border-white object-cover shadow-md dark:border-[#172B4D]"
                />

                <div className="pb-1">
                  <h2 className="text-2xl font-extrabold text-[#172B4D] dark:text-white">
                    {user.name}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">
                    {user.email}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setEditName(user.name);
                  setIsEditing(true);
                }}
                className="rounded-xl bg-[#172B4D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#347C68]"
              >
                Edit Profile
              </button>
            </div>

            {/* Account Information */}
            <div className="mt-12">
              <h3 className="text-lg font-extrabold text-[#172B4D] dark:text-white">
                Personal Information
              </h3>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F7F5F0] p-5 dark:bg-[#101D32]">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Full Name
                  </p>

                  <p className="mt-2 font-bold text-[#172B4D] dark:text-white">
                    {user.name}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F5F0] p-5 dark:bg-[#101D32]">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Email Address
                  </p>

                  <p className="mt-2 break-all font-bold text-[#172B4D] dark:text-white">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Activity Statistics */}
            <div className="mt-10">
              <h3 className="text-lg font-extrabold text-[#172B4D] dark:text-white">
                My Activities
              </h3>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Link
                  href="/joined-events"
                  className="rounded-xl border border-[#E6E1D8] p-6 transition hover:border-[#347C68] hover:shadow-md dark:border-[#30415B]"
                >
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    Joined Events
                  </p>

                  <p className="mt-2 text-3xl font-extrabold text-[#347C68]">
                    {user.joinedEvents}
                  </p>

                  <p className="mt-3 text-xs font-bold text-[#347C68]">
                    View Joined Events →
                  </p>
                </Link>

                <Link
                  href="/manage-events"
                  className="rounded-xl border border-[#E6E1D8] p-6 transition hover:border-[#496B9A] hover:shadow-md dark:border-[#30415B]"
                >
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    Created Events
                  </p>

                  <p className="mt-2 text-3xl font-extrabold text-[#496B9A]">
                    {user.createdEvents}
                  </p>

                  <p className="mt-3 text-xs font-bold text-[#496B9A]">
                    Manage Your Events →
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5">
          <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl dark:bg-[#172B4D]">
            <h2 className="text-xl font-extrabold text-[#172B4D] dark:text-white">
              Edit Your Profile
            </h2>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-300">
              Update your display name.
            </p>

            <label className="mt-6 block text-sm font-bold text-[#172B4D] dark:text-white">
              Full Name
            </label>

            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#D8E0EA] bg-white px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#347C68] dark:border-[#30415B] dark:bg-[#101D32] dark:text-white"
              placeholder="Enter your name"
            />

            <div className="mt-7 flex justify-end gap-3">
              <button
                onClick={() => setIsEditing(false)}
                className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-100 dark:border-gray-500 dark:text-white dark:hover:bg-[#30415B]"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                disabled={!editName.trim()}
                className="rounded-xl bg-[#347C68] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#286653] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
