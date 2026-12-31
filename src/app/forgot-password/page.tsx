"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { LuMailCheck } from "react-icons/lu";
import { authClient, assertAuthSuccess } from "@/lib/auth-client";
import { getErrorMessage } from "@/lib/utils";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSending(true);
    try {
      const { error } = await authClient.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}/reset-password`,
      });
      assertAuthSuccess(error);
      setSent(true);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="page-container flex min-h-[80vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-primary/40 bg-white p-8 shadow-sm sm:p-10">
        {sent ? (
          <div className="text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-ink">
              <LuMailCheck size={30} />
            </span>
            <h1 className="mt-5 text-2xl font-bold">Check your email</h1>
            <p className="mt-2 text-sm text-ink/80">
              If an account exists for {email}, we sent a link to reset your
              password. It expires in 30 minutes.
            </p>
            <Link href="/login" className="btn-primary mt-6">
              Back to login
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-center text-3xl font-bold">Forgot password?</h1>
            <p className="mt-2 text-center text-sm text-ink/75">
              Enter your email and we will send you a reset link.
            </p>
            <form onSubmit={submit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="f-email"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="f-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="btn-primary w-full"
              >
                {sending ? "Sending..." : "Send reset link"}
              </button>
            </form>
            <p className="mt-6 text-center text-sm">
              <Link
                href="/login"
                className="font-semibold text-leaf hover:underline"
              >
                Back to login
              </Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
