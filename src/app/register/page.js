"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password Validation Rules
  const passwordRules = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "At least one uppercase letter (A-Z)",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "At least one lowercase letter (a-z)",
      valid: /[a-z]/.test(password),
    },
    {
      label: "At least one special character",
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const isPasswordValid = passwordRules.every((rule) => rule.valid);

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#F7F5F0] px-5 py-16 dark:bg-[#101D32]">
      <div className="w-full max-w-lg rounded-3xl border border-[#E6E1D8] bg-white p-8 shadow-sm dark:border-[#344966] dark:bg-[#203653] sm:p-10">
        {/* Logo */}
        <Link href="/" className="mb-7 flex items-center justify-center">
          <img
            src="/images/logo-light.png"
            alt="Pashe Daran"
            className="h-16 w-auto object-contain dark:hidden"
          />

          <img
            src="/images/logo-dark.png"
            alt="Pashe Daran"
            className="hidden h-16 w-auto object-contain dark:block"
          />
        </Link>

        {/* Heading */}
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#347C68]">
            Join Our Community
          </span>

          <h1 className="mt-3 text-3xl font-extrabold text-[#172B4D] dark:text-white">
            Create an Account
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#667085] dark:text-[#B8C4D6]">
            Join Pashe Daran and be a part of meaningful change.
          </p>
        </div>

        {/* Register Form */}
        <form className="mt-8 space-y-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
            >
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              required
              autoComplete="name"
              className="w-full rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
            />
          </div>

          {/* Photo URL */}
          <div>
            <label
              htmlFor="photoURL"
              className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
            >
              Profile Photo URL
            </label>

            <input
              id="photoURL"
              name="photoURL"
              type="url"
              placeholder="Enter your photo URL"
              required
              className="w-full rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
                className="w-full rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3 pr-20 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#347C68]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Remaining Password Rules */}
            {password.length > 0 && (
              <div className="mt-4 rounded-xl bg-[#F7F5F0] p-4 dark:bg-[#172B4D]">
                {passwordRules.filter((rule) => !rule.valid).length > 0 ? (
                  <>
                    <p className="mb-3 text-xs font-bold text-[#172B4D] dark:text-white">
                      Still need to:
                    </p>

                    <div className="space-y-2">
                      {passwordRules
                        .filter((rule) => !rule.valid)
                        .map((rule) => (
                          <div
                            key={rule.label}
                            className="flex items-center gap-2 text-xs text-[#B94B55]"
                          >
                            <span>○</span>
                            <span>{rule.label}</span>
                          </div>
                        ))}
                    </div>
                  </>
                ) : (
                  <p className="text-xs font-bold text-[#347C68]">
                    ✓ Your password meets all requirements!
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-semibold text-[#172B4D] dark:text-white"
            >
              Confirm Password
            </label>

            <div className="relative">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                autoComplete="new-password"
                className="w-full rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3 pr-20 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] dark:border-[#344966] dark:bg-[#172B4D] dark:text-white"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#347C68]"
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>

            {confirmPassword && (
              <p
                className={`mt-2 text-xs ${
                  password === confirmPassword
                    ? "text-[#347C68]"
                    : "text-[#B94B55]"
                }`}
              >
                {password === confirmPassword
                  ? "Passwords match ✓"
                  : "Passwords do not match"}
              </p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={!isPasswordValid || password !== confirmPassword}
            className="w-full rounded-lg bg-[#172B4D] py-3.5 text-sm font-bold text-white transition hover:bg-[#243D63] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Create Account
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#E6E1D8] dark:bg-[#344966]" />

          <span className="text-xs font-semibold text-[#98A2B3]">
            OR CONTINUE WITH
          </span>

          <div className="h-px flex-1 bg-[#E6E1D8] dark:bg-[#344966]" />
        </div>

        {/* Google Registration */}
        <button
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#E6E1D8] bg-white py-3 text-sm font-bold text-[#172B4D] transition hover:bg-[#F7F5F0] dark:border-[#344966] dark:bg-[#172B4D] dark:text-white dark:hover:bg-[#243D63]"
        >
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google"
            className="h-5 w-5"
          />
          Continue with Google
        </button>

        {/* Login Link */}
        <p className="mt-8 text-center text-sm text-[#667085] dark:text-[#B8C4D6]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#B94B55] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
