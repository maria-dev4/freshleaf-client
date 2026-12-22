"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import GoogleButton from "@/components/GoogleButton";
import PasswordInput from "@/components/PasswordInput";
import { User, useAuth } from "@/context/AuthContext";
import { dashboardPath, getErrorMessage, safeRedirect } from "@/lib/utils";

function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const goNext = (user: User) => {
    router.push(
      safeRedirect(params.get("redirect")) || dashboardPath(user.role),
    );
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const user = await login(email, password);
      toast.success("Welcome back, " + user.name);
      goNext(user);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="l-email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="l-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input-field"
          />
        </div>
        <div>
          <label
            htmlFor="l-password"
            className="mb-1.5 block text-sm font-medium"
          >
            Password
          </label>
          <PasswordInput
            id="l-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your strong password"
          />
          <div className="mt-2 text-right">
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-leaf-light hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full"
        >
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-ink/70">
        <span className="h-px flex-1 bg-primary/50" />
        or
        <span className="h-px flex-1 bg-primary/50" />
      </div>

      <GoogleButton onDone={goNext} />
    </>
  );
}

export default function LoginPage() {
  return (
    <section className="page-container flex min-h-[80vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-primary/40 bg-white p-8 shadow-sm sm:p-10">
        <h1 className="text-center text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-center text-sm text-ink/75">
          Login to continue shopping with FreshLeaf
        </p>
        <Suspense
          fallback={<p className="mt-8 text-center text-sm">Loading...</p>}
        >
          <LoginForm />
        </Suspense>
        <p className="mt-6 text-center text-sm text-ink/80">
          New to FreshLeaf?{" "}
          <Link
            href="/register"
            className="font-semibold text-leaf hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}
