"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarDays,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Handshake,
  Home,
  LogOut,
  Menu,
  Moon,
  PlusCircle,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import { useToast } from "@/components/shared/ToastProvider";

const navLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Upcoming Events", href: "/upcoming-events", icon: CalendarDays },
];

const privateLinks = [
  { name: "My Profile", href: "/profile", icon: UserRound },
  { name: "Create Event", href: "/create-event", icon: PlusCircle },
  { name: "Manage Events", href: "/manage-events", icon: ClipboardList },
  { name: "Joined Events", href: "/joined-events", icon: Handshake },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const toast = useToast();
  const dropdownRef = useRef(null);

  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);

  // Dropdown baire click korle bondho hobe
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("pashe-daran-theme", isDark ? "dark" : "light");
  };

  const handleLogout = async () => {
    try {
      await signOut();
      setProfileMenu(false);
      setMobileMenu(false);
      toast.success("Logged out successfully.");
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Failed to logout. Please try again.");
    }
  };

  const handleHomeClick = (e) => {
    setMobileMenu(false);
    setProfileMenu(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const userName = user?.name || "User";
  const userEmail = user?.email || "";
  const userImage = user?.image || "";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E6E1D8] bg-[#F7F5F0]/95 backdrop-blur-md dark:border-[#2E3A4E] dark:bg-[#12161F]/95">
      <nav className="mx-auto flex min-h-[82px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <Link href="/" onClick={handleHomeClick} className="shrink-0">
          <img
            src="/images/logo-light.png"
            alt="Pashe Daran"
            className="h-auto w-[180px] object-contain dark:hidden"
          />
          <img
            src="/images/logo-dark.png"
            alt="Pashe Daran"
            className="hidden h-auto w-[180px] object-contain dark:block"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={link.href === "/" ? handleHomeClick : undefined}
                className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#B94B55] dark:text-[#D6AD55]"
                    : "text-[#172B4D] hover:text-[#B94B55] dark:text-[#F8FAFC] dark:hover:text-[#D6AD55]"
                }`}
              >
                <Icon size={16} />
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E1D8] text-[#172B4D] transition hover:bg-[#E6E1D8] dark:border-[#2E3A4E] dark:text-[#F8FAFC] dark:hover:bg-[#222B3B]"
          >
            <Moon size={18} className="dark:hidden" />
            <Sun size={18} className="hidden dark:block text-[#D6AD55]" />
          </button>

          {/* Authentication Actions */}
          {!isPending &&
            (user ? (
              <div ref={dropdownRef} className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setProfileMenu((prev) => !prev)}
                  aria-expanded={profileMenu}
                  title={userName}
                  className="group relative flex items-center gap-2 rounded-full border border-[#E6E1D8] py-1 pl-1 pr-3 transition hover:bg-[#E6E1D8] dark:border-[#2E3A4E] dark:hover:bg-[#222B3B]"
                >
                  {userImage ? (
                    <img
                      src={userImage}
                      alt={userName}
                      title={userName}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      title={userName}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#347C68] text-sm font-bold text-white"
                    >
                      {userInitial}
                    </span>
                  )}

                  <span className="max-w-[120px] truncate text-sm font-bold text-[#172B4D] dark:text-white">
                    {userName}
                  </span>

                  {profileMenu ? (
                    <ChevronUp
                      size={16}
                      className="text-[#172B4D] dark:text-white"
                    />
                  ) : (
                    <ChevronDown
                      size={16}
                      className="text-[#172B4D] dark:text-white"
                    />
                  )}

                  {/* Hover Tooltip */}
                  <span className="pointer-events-none absolute -bottom-9 left-0 whitespace-nowrap rounded-md bg-[#172B4D] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 dark:bg-[#F7F5F0] dark:text-[#172B4D]">
                    {userName}
                  </span>
                </button>

                {/* Profile Dropdown */}
                {profileMenu && (
                  <div className="absolute right-0 top-full mt-3 w-60 overflow-hidden rounded-xl border border-[#E6E1D8] bg-white py-2 shadow-xl dark:border-[#2E3A4E] dark:bg-[#222B3B]">
                    <div className="border-b border-[#E6E1D8] px-4 py-3 dark:border-[#2E3A4E]">
                      <p className="truncate text-sm font-bold text-[#172B4D] dark:text-white">
                        {userName}
                      </p>

                      <p className="mt-1 truncate text-xs text-[#667085] dark:text-[#CBD5E1]">
                        {userEmail}
                      </p>
                    </div>

                    {privateLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setProfileMenu(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#172B4D] transition hover:bg-[#F7F5F0] dark:text-white dark:hover:bg-[#222B3B]"
                        >
                          <Icon size={16} className="text-[#347C68]" />
                          {link.name}
                        </Link>
                      );
                    })}

                    <div className="mt-1 border-t border-[#E6E1D8] pt-2 dark:border-[#2E3A4E]">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-bold text-[#B94B55] transition hover:bg-[#F7F5F0] dark:hover:bg-[#222B3B]"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden rounded-lg bg-[#B94B55] px-6 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#a63e48] sm:inline-flex"
              >
                Login
              </Link>
            ))}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenu((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenu}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E1D8] text-[#172B4D] dark:border-[#2E3A4E] dark:text-white md:hidden"
          >
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <div className="border-t border-[#E6E1D8] bg-[#F7F5F0] px-5 py-5 dark:border-[#2E3A4E] dark:bg-[#12161F] md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={
                    link.href === "/"
                      ? handleHomeClick
                      : () => setMobileMenu(false)
                  }
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#172B4D] hover:text-[#B94B55] dark:text-[#F8FAFC]"
                >
                  <Icon size={16} className="text-[#347C68]" />
                  {link.name}
                </Link>
              );
            })}

            {!isPending &&
              (user ? (
                <>
                  <div className="my-2 border-t border-[#E6E1D8] dark:border-[#2E3A4E]" />

                  <div className="flex items-center gap-3">
                    {userImage ? (
                      <img
                        src={userImage}
                        alt={userName}
                        title={userName}
                        className="h-11 w-11 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#347C68] text-sm font-bold text-white">
                        {userInitial}
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#172B4D] dark:text-white">
                        {userName}
                      </p>

                      <p className="truncate text-xs text-[#667085] dark:text-[#CBD5E1]">
                        {userEmail}
                      </p>
                    </div>
                  </div>

                  {privateLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenu(false)}
                        className="flex items-center gap-3 text-sm font-semibold text-[#172B4D] dark:text-white"
                      >
                        <Icon size={16} className="text-[#347C68]" />
                        {link.name}
                      </Link>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B94B55] px-5 py-3 text-sm font-bold text-white"
                  >
                    <LogOut size={16} />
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
