"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UserRound,
  Camera,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import { authClient, useSession } from "@/lib/auth-client";
import { useToast } from "@/components/shared/ToastProvider";
import { ProfileSkeleton } from "@/components/shared/Skeletons";

export default function ProfilePage() {
  const router = useRouter();
  const toast = useToast();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [editedName, setEditedName] = useState(null);
  const [editedPhotoURL, setEditedPhotoURL] = useState(null);
  // User edit na korle session value fallback hobe
  const name = editedName ?? user?.name ?? "";
  const photoURL = editedPhotoURL ?? user?.image ?? "";
  const [profileImageError, setProfileImageError] = useState(false);
  const [previewImageError, setPreviewImageError] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState({});
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  const passwordRules = [
    ["6+ characters", newPassword.length >= 6],
    ["Uppercase letter", /[A-Z]/.test(newPassword)],
    ["Lowercase letter", /[a-z]/.test(newPassword)],
  ];

  const isPasswordValid = passwordRules.every((rule) => rule[1]);
  const passwordsMatch =
    confirmPassword.length > 0 && newPassword === confirmPassword;

  const togglePassword = (field) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileMessage("");
    setProfileError("");

    if (!name.trim()) {
      const msg = "Name cannot be empty.";
      setProfileError(msg);
      toast.error(msg);
      return;
    }

    if (photoURL.trim()) {
      try {
        const url = new URL(photoURL.trim());
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
      } catch {
        const msg = "Please enter a valid HTTP or HTTPS photo URL.";
        setProfileError(msg);
        toast.error(msg);
        return;
      }

      if (previewImageError) {
        const msg = "Please use a working image URL.";
        setProfileError(msg);
        toast.error(msg);
        return;
      }
    }

    // Better Auth diye user profile update kora
    try {
      setProfileLoading(true);
      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: photoURL.trim() || null,
      });
      if (error) throw error;
      setProfileMessage("Profile updated successfully.");
      toast.success("Profile updated successfully.");
      router.refresh();
    } catch (err) {
      const msg = err.message || "Failed to update profile.";
      setProfileError(msg);
      toast.error(msg);
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordMessage("");
    setPasswordError("");

    if (!currentPassword || !isPasswordValid || !passwordsMatch) {
      const msg = "Please check your password information.";
      setPasswordError(msg);
      toast.error(msg);
      return;
    }

    try {
      setPasswordLoading(true);
      const { error } = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: true,
      });
      if (error) throw error;

      setPasswordMessage("Password changed successfully.");
      toast.success("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      const msg = err.message || "Failed to change password.";
      setPasswordError(msg);
      toast.error(msg);
    } finally {
      setPasswordLoading(false);
    }
  };

  if (isPending || !user) {
    return (
      <section className="min-h-screen bg-[#F7F5F0] px-4 py-8 dark:bg-[#12161F] sm:px-6">
        <ProfileSkeleton />
      </section>
    );
  }

  const initial = (user.name || "U").charAt(0).toUpperCase();
  const inputClass =
    "w-full rounded-lg border border-[#D8E0EA] bg-[#F7F5F0] px-3 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#347C68] dark:border-[#2E3A4E] dark:bg-[#12161F] dark:text-white";
  const labelClass =
    "mb-1.5 block text-xs font-bold text-[#172B4D] dark:text-gray-200";
  const cardClass =
    "rounded-xl border border-[#E6E1D8] bg-white p-5 shadow-sm dark:border-[#2E3A4E] dark:bg-[#222B3B]";

  return (
    <section className="min-h-screen bg-[#F7F5F0] px-4 py-8 dark:bg-[#12161F] sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#347C68]">
              Account Settings
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-[#172B4D] dark:text-white">
              My Profile
            </h1>
          </div>
          <Link
            href="/"
            className="text-sm font-semibold text-[#347C68] hover:underline"
          >
            Back to Home
          </Link>
        </div>

        {/* Profile Header */}
        <div className={`${cardClass} mb-5 flex items-center gap-4`}>
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#347C68] text-2xl font-bold text-white">
            {user.image && !profileImageError ? (
              <Image
                src={user.image}
                alt={user.name || "Profile"}
                fill
                sizes="64px"
                unoptimized
                className="object-cover"
                onError={() => setProfileImageError(true)}
              />
            ) : (
              initial
            )}
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold text-[#172B4D] dark:text-white">
              {user.name}
            </h2>
            <p className="truncate text-sm text-gray-500 dark:text-gray-300">
              {user.email}
            </p>
            <p className="mt-1 text-xs text-[#347C68]">Member Account</p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {/* Personal Information */}
          <div className={cardClass}>
            <div className="mb-4 flex items-center gap-2">
              <UserRound size={19} className="text-[#347C68]" />
              <h2 className="font-bold text-[#172B4D] dark:text-white">
                Personal Information
              </h2>
            </div>

            <form onSubmit={handleProfileUpdate} className="space-y-3">
              <div>
                <label htmlFor="profileName" className={labelClass}>
                  Full Name
                </label>
                <input
                  id="profileName"
                  value={name}
                  onChange={(e) => setEditedName(e.target.value)}
                  required
                  className={inputClass}
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="profilePhoto" className={labelClass}>
                  <span className="flex items-center gap-1.5">
                    <Camera size={14} /> Profile Photo URL
                  </span>
                </label>
                <input
                  id="profilePhoto"
                  type="url"
                  value={photoURL}
                  onChange={(e) => {
                    setEditedPhotoURL(e.target.value);
                    setPreviewImageError(false);
                  }}
                  className={inputClass}
                  placeholder="https://example.com/photo.jpg"
                />
              </div>

              {photoURL.trim() && (
                <div className="flex items-center gap-3 rounded-lg bg-[#F7F5F0] p-2.5 dark:bg-[#12161F]">
                  {!previewImageError ? (
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={photoURL.trim()}
                        alt="Photo preview"
                        fill
                        unoptimized
                        sizes="48px"
                        className="object-cover"
                        onError={() => setPreviewImageError(true)}
                      />
                    </div>
                  ) : (
                    <AlertCircle className="text-[#B94B55]" size={22} />
                  )}
                  <p className="text-xs text-gray-500 dark:text-gray-300">
                    {previewImageError
                      ? "Unable to load this image."
                      : "Photo preview"}
                  </p>
                </div>
              )}

              {profileError && (
                <p className="text-xs text-[#B94B55]">{profileError}</p>
              )}
              {profileMessage && (
                <p className="flex items-center gap-1.5 text-xs text-[#347C68]">
                  <CheckCircle2 size={15} />
                  {profileMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={profileLoading || previewImageError}
                className="flex items-center gap-2 rounded-lg bg-[#172B4D] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#243D63] disabled:opacity-50"
              >
                {profileLoading && (
                  <LoaderCircle size={16} className="animate-spin" />
                )}
                Save Changes
              </button>
            </form>

            <div className="mt-4 border-t border-[#E6E1D8] pt-3 dark:border-[#2E3A4E]">
              <p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#172B4D] dark:text-white">
                <Mail size={14} /> Email Address
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-300">
                {user.email}
              </p>
              <p className="mt-1 text-[11px] text-gray-400">
                Email changes are currently disabled.
              </p>
            </div>
          </div>

          {/* Password & Security */}
          <div className={cardClass}>
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck size={19} className="text-[#B94B55]" />
              <h2 className="font-bold text-[#172B4D] dark:text-white">
                Password & Security
              </h2>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-3">
              {[
                [
                  "currentPassword",
                  "Current Password",
                  currentPassword,
                  setCurrentPassword,
                ],
                ["newPassword", "New Password", newPassword, setNewPassword],
                [
                  "confirmPassword",
                  "Confirm New Password",
                  confirmPassword,
                  setConfirmPassword,
                ],
              ].map(([id, label, value, setter]) => (
                <div key={id}>
                  <label htmlFor={id} className={labelClass}>
                    {label}
                  </label>
                  <div className="relative">
                    <input
                      id={id}
                      type={showPasswords[id] ? "text" : "password"}
                      value={value}
                      onChange={(e) => setter(e.target.value)}
                      required
                      className={`${inputClass} pr-10`}
                      autoComplete={
                        id === "currentPassword"
                          ? "current-password"
                          : "new-password"
                      }
                    />
                    <button
                      type="button"
                      onClick={() => togglePassword(id)}
                      aria-label={
                        showPasswords[id] ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      {showPasswords[id] ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                </div>
              ))}

              {newPassword && (
                <div className="grid grid-cols-3 gap-1.5">
                  {passwordRules.map(([label, valid]) => (
                    <p
                      key={label}
                      className={`flex items-center gap-1 text-[11px] ${
                        valid ? "text-[#347C68]" : "text-gray-400"
                      }`}
                    >
                      <CheckCircle2 size={12} /> {label}
                    </p>
                  ))}
                </div>
              )}

              {confirmPassword && !passwordsMatch && (
                <p className="text-xs text-[#B94B55]">
                  Passwords do not match.
                </p>
              )}
              {passwordError && (
                <p className="text-xs text-[#B94B55]">{passwordError}</p>
              )}
              {passwordMessage && (
                <p className="flex items-center gap-1 text-xs text-[#347C68]">
                  <CheckCircle2 size={14} />
                  {passwordMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={
                  passwordLoading ||
                  !currentPassword ||
                  !isPasswordValid ||
                  !passwordsMatch
                }
                className="flex items-center gap-2 rounded-lg bg-[#B94B55] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#A33D47] disabled:opacity-50"
              >
                {passwordLoading ? (
                  <LoaderCircle size={16} className="animate-spin" />
                ) : (
                  <LockKeyhole size={16} />
                )}
                Change Password
              </button>
            </form>
          </div>
        </div>

        {/* My Activities */}
        <div className={`${cardClass} mt-5`}>
          <div className="mb-3 flex items-center gap-2">
            <CalendarDays size={19} className="text-[#A47B25]" />
            <h2 className="font-bold text-[#172B4D] dark:text-white">
              My Activities
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/joined-events"
              className="rounded-lg border border-[#E6E1D8] p-3 transition hover:border-[#347C68] dark:border-[#2E3A4E]"
            >
              <p className="text-sm font-semibold text-[#172B4D] dark:text-white">
                Joined Events
              </p>
              <p className="mt-1 text-xs text-[#347C68]">View Joined Events</p>
            </Link>
            <Link
              href="/manage-events"
              className="rounded-lg border border-[#E6E1D8] p-3 transition hover:border-[#496B9A] dark:border-[#2E3A4E]"
            >
              <p className="text-sm font-semibold text-[#172B4D] dark:text-white">
                Created Events
              </p>
              <p className="mt-1 text-xs text-[#496B9A]">Manage Your Events</p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
