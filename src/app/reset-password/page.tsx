"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import PasswordInput from "@/components/PasswordInput";
import { authClient, assertAuthSuccess } from "@/lib/auth-client";
import { getErrorMessage } from "@/lib/utils";

function ResetForm() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") || "";
  const email = params.get("email") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  if (!token || !email) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Invalid reset link</h1>
        <p className="mt-2 text-sm text-ink/80">
          Please request a new password reset link.
        </p>
        <Link href="/forgot-password" className="btn-primary mt-6">
          Request new link
        </Link>
      </div>
    );
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (password.length < 6)
      return setError("Password must be at least 6 characters");
    if (!/[A-Z]/.test(password))
      return setError("Password must have an uppercase letter");
    if (!/[a-z]/.test(password))
      return setError("Password must have a lowercase letter");
    if (password !== confirm) return setError("Passwords do not match");
    setError("");
    setSaving(true);
    try {
      const { error: authError } = await authClient.resetPassword({
        newPassword: password,
        token,
      });
      assertAuthSuccess(authError);
      toast.success("Password updated, please login");
      router.push("/login");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <h1 className="text-center text-3xl font-bold">Set a new password</h1>
      <p className="mt-2 text-center text-sm text-ink/75">for {email}</p>
      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        <div>
          <label
            htmlFor="n-password"
            className="mb-1.5 block text-sm font-medium"
          >
            New password
          </label>
          <PasswordInput
            id="n-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="Uppercase, lowercase, 6+ characters"
          />
        </div>
        <div>
          <label
            htmlFor="n-confirm"
            className="mb-1.5 block text-sm font-medium"
          >
            Confirm password
          </label>
          <PasswordInput
            id="n-confirm"
            value={confirm}
            onChange={(e) => {
              setConfirm(e.target.value);
              setError("");
            }}
          />
          {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
        </div>
        <button type="submit" disabled={saving} className="btn-primary w-full">
          {saving ? "Saving..." : "Update password"}
        </button>
      </form>
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <section className="page-container flex min-h-[80vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-primary/40 bg-white p-8 shadow-sm sm:p-10">
        <Suspense fallback={<div className="skeleton h-48" />}>
          <ResetForm />
        </Suspense>
      </div>
    </section>
  );
}
