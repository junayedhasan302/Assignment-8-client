"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { signIn, useSession } from "@/lib/auth-client";
import { useToast } from "@/components/shared/ToastProvider";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const router = useRouter();
  const toast = useToast();
  const { data: session, isPending } = useSession();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Authenticated user ke login page e rakha jabe na
  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace("/");
    }
  }, [isPending, session, router]);

  // Form submit er age field validate kora
  const validateForm = () => {
    const errors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      errors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!password) {
      errors.password = "Password is required.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Email and Password Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setLoading(true);

    try {
      const result = await signIn.email({
        email: email.trim(),
        password,
        callbackURL: "/",
      });

      if (result.error) {
        const msg =
          result.error.message || "Invalid email or password. Please try again.";
        setError(msg);
        toast.error(msg);
        return;
      }

      toast.success("Welcome back! Signed in successfully.");
      router.push("/");
      router.refresh();
    } catch (err) {
      const msg = err.message || "Something went wrong. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const result = await signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/`,
        errorCallbackURL: `${window.location.origin}/login`,
      });

      if (result?.error) {
        const msg = result.error.message || "Google login failed.";
        setError(msg);
        toast.error(msg);
        setLoading(false);
      }
    } catch (err) {
      const msg = err.message || "Google login failed.";
      setError(msg);
      toast.error(msg);
      setLoading(false);
    }
  };

  if (isPending || session?.user) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#F7F5F0] dark:bg-[#12161F]">
        <LoaderCircle className="animate-spin text-[#347C68]" size={30} />
      </main>
    );
  }

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#F7F5F0] px-5 py-16 dark:bg-[#12161F]">
      <div className="w-full max-w-md rounded-3xl border border-[#E6E1D8] bg-white p-8 shadow-sm dark:border-[#2E3A4E] dark:bg-[#19202C] sm:p-10">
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

          <p className="mt-3 text-sm leading-6 text-[#667085] dark:text-[#CBD5E1]">
            Sign in to discover events and make a difference together.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} noValidate className="mt-8 space-y-5">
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
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: "" }));
                }
              }}
              required
              autoComplete="email"
              className="w-full rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-white"
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs font-medium text-[#B94B55]">
                {fieldErrors.email}
              </p>
            )}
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
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors((prev) => ({ ...prev, password: "" }));
                  }
                }}
                required
                autoComplete="current-password"
                className="w-full rounded-lg border border-[#E6E1D8] bg-[#F7F5F0] px-4 py-3 pr-12 text-sm text-[#172B4D] outline-none transition focus:border-[#347C68] dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-white"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#667085] transition hover:text-[#347C68]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="mt-1.5 text-xs font-medium text-[#B94B55]">
                {fieldErrors.password}
              </p>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-[#B94B55]/20 bg-[#B94B55]/10 px-4 py-3 text-sm text-[#B94B55]">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B4D] py-3.5 text-sm font-bold text-white transition hover:bg-[#243D63] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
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
          onClick={handleGoogleLogin}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#E6E1D8] bg-white py-3 text-sm font-bold text-[#172B4D] transition hover:bg-[#F7F5F0] disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-white dark:hover:bg-[#243D63]"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Register Link */}
        <p className="mt-8 text-center text-sm text-[#667085] dark:text-[#CBD5E1]">
          Don&apos;t have an account?{" "}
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
