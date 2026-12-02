"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Upcoming Events", href: "/upcoming-events" },
];

const privateLinks = [
  { name: "My Profile", href: "/profile", icon: "👤" },
  { name: "Create Event", href: "/create-event", icon: "➕" },
  { name: "Manage Events", href: "/manage-events", icon: "📋" },
  { name: "Joined Events", href: "/joined-events", icon: "🤝" },
];

export default function Navbar() {
  const router = useRouter();

  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [theme, setTheme] = useState("light");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);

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

  // Real Logout
  const handleLogout = async () => {
    try {
      await signOut();

      setProfileMenu(false);
      setMobileMenu(false);

      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const userName = user?.name || "User";
  const userEmail = user?.email || "";
  const userImage = user?.image || "https://i.pravatar.cc/100";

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

          {/* Authentication Actions */}
          {!isPending &&
            (user ? (
              <div className="relative hidden md:block">
                <button
                  onClick={() => setProfileMenu(!profileMenu)}
                  aria-expanded={profileMenu}
                  className="flex items-center gap-2 rounded-full border border-[#E6E1D8] py-1 pl-1 pr-3 transition hover:bg-[#E6E1D8] dark:border-[#344966] dark:hover:bg-[#203653]"
                >
                  <img
                    src={userImage}
                    alt="User profile"
                    className="h-10 w-10 rounded-full object-cover"
                  />

                  <span className="text-sm font-bold text-[#172B4D] dark:text-white">
                    {userName}
                  </span>

                  <span className="text-xs text-[#172B4D] dark:text-white">
                    {profileMenu ? "▲" : "▼"}
                  </span>
                </button>

                {/* Profile Dropdown */}
                {profileMenu && (
                  <div className="absolute right-0 top-full mt-3 w-60 overflow-hidden rounded-xl border border-[#E6E1D8] bg-white py-2 shadow-xl dark:border-[#344966] dark:bg-[#172B4D]">
                    <div className="border-b border-[#E6E1D8] px-4 py-3 dark:border-[#344966]">
                      <p className="text-sm font-bold text-[#172B4D] dark:text-white">
                        {userName}
                      </p>

                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-300">
                        {userEmail}
                      </p>
                    </div>

                    {privateLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setProfileMenu(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#172B4D] transition hover:bg-[#F7F5F0] dark:text-white dark:hover:bg-[#203653]"
                      >
                        <span>{link.icon}</span>
                        {link.name}
                      </Link>
                    ))}

                    <div className="mt-1 border-t border-[#E6E1D8] pt-2 dark:border-[#344966]">
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-3 text-left text-sm font-bold text-[#B94B55] transition hover:bg-[#F7F5F0] dark:hover:bg-[#203653]"
                      >
                        ↪ Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden rounded-lg bg-[#B94B55] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#a63e48] sm:inline-flex"
              >
                Login
              </Link>
            ))}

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

            {!isPending &&
              (user ? (
                <>
                  <div className="my-2 border-t border-[#E6E1D8] dark:border-[#344966]" />

                  <div className="flex items-center gap-3">
                    <img
                      src={userImage}
                      alt="User profile"
                      className="h-11 w-11 rounded-full object-cover"
                    />

                    <div>
                      <p className="text-sm font-bold text-[#172B4D] dark:text-white">
                        {userName}
                      </p>

                      <p className="text-xs text-gray-500 dark:text-gray-300">
                        {userEmail}
                      </p>
                    </div>
                  </div>

                  {privateLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenu(false)}
                      className="flex items-center gap-3 text-sm font-semibold text-[#172B4D] dark:text-white"
                    >
                      <span>{link.icon}</span>
                      {link.name}
                    </Link>
                  ))}

                  <button
                    onClick={handleLogout}
                    className="w-full rounded-lg bg-[#B94B55] px-5 py-3 text-center text-sm font-bold text-white"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenu(false)}
                  className="w-full rounded-lg bg-[#B94B55] px-5 py-3 text-center text-sm font-bold text-white"
                >
                  Login
                </Link>
              ))}
          </div>
        </div>
      )}
    </header>
  );
}
