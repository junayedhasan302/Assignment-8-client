"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#F7F5F0] px-5 py-16 dark:bg-[#101D32]">
      <div className="w-full max-w-md rounded-3xl border border-[#E6E1D8] bg-white p-8 shadow-sm dark:border-[#344966] dark:bg-[#203653] sm:p-10">
        {/* Light and Dark Logo */}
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
            Welcome Back
          </span>

          <h1 className="mt-3 text-3xl font-extrabold text-[#172B4D] dark:text-white">
            Sign In to Pashe Daran
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#667085] dark:text-[#B8C4D6]">
            Sign in to discover events and make a difference together.
          </p>
        </div>

        {/* Login Form */}
        <form className="mt-8 space-y-5">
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
                placeholder="Enter your password"
                required
                autoComplete="current-password"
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
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-[#172B4D] py-3.5 text-sm font-bold text-white transition hover:bg-[#243D63]"
          >
            Sign In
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

        {/* Google Login */}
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

        {/* Register Link */}
        <p className="mt-8 text-center text-sm text-[#667085] dark:text-[#B8C4D6]">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-[#B94B55] hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </main>
  );
}
