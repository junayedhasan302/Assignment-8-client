"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Upcoming Events", href: "/upcoming-events" },
];

export default function Navbar() {
  const [theme, setTheme] = useState("light");
  const [mobileMenu, setMobileMenu] = useState(false);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("pashe-daran-theme") || "light";

    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);

    document.documentElement.classList.toggle("dark", newTheme === "dark");

    localStorage.setItem("pashe-daran-theme", newTheme);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E6E1D8] bg-[#F7F5F0]/95 backdrop-blur-md dark:border-[#344966] dark:bg-[#101D32]/95">
      <nav className="mx-auto flex min-h-[82px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <img
            src={
              theme === "dark"
                ? "/images/logo-dark.png"
                : "/images/logo-light.png"
            }
            alt="Pashe Daran"
            className="h-auto w-[180px] object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#172B4D] transition-colors hover:text-[#B94B55] dark:text-[#F7F5F0] dark:hover:text-[#D77A80]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E1D8] text-lg transition hover:bg-[#E6E1D8] dark:border-[#344966] dark:hover:bg-[#203653]"
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          {/* Login Button */}
          <Link
            href="/login"
            className="hidden rounded-lg bg-[#B94B55] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#a63e48] sm:inline-flex"
          >
            Login
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenu}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E1D8] text-xl text-[#172B4D] dark:border-[#344966] dark:text-white md:hidden"
          >
            {mobileMenu ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <div className="border-t border-[#E6E1D8] bg-[#F7F5F0] px-5 py-5 dark:border-[#344966] dark:bg-[#101D32] md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenu(false)}
                className="text-sm font-semibold text-[#172B4D] hover:text-[#B94B55] dark:text-[#F7F5F0]"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/login"
              onClick={() => setMobileMenu(false)}
              className="w-full rounded-lg bg-[#B94B55] px-5 py-3 text-center text-sm font-bold text-white"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
