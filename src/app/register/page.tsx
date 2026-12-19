"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import GoogleButton from "@/components/GoogleButton";
import { useAuth } from "@/context/AuthContext";
import { dashboardPath, getErrorMessage } from "@/lib/utils";

type Errors = {
  name?: string;
  email?: string;
  photoURL?: string;
  password?: string;
};

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
    role: "customer" as "customer" | "manager",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const found: Errors = {};
    if (form.name.trim().length < 2)
      found.name = "Name must be at least 2 characters";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = "Enter a valid email";
    if (form.photoURL && !/^https?:\/\/\S+$/.test(form.photoURL))
      found.photoURL = "Enter a valid photo URL";
    if (form.password.length < 6)
      found.password = "Password must be at least 6 characters";
    else if (!/[A-Z]/.test(form.password))
      found.password = "Password must have an uppercase letter";
    else if (!/[a-z]/.test(form.password))
      found.password = "Password must have a lowercase letter";
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await register(form);
      toast.success("Registration successful, please login");
      router.push("/login");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-container flex min-h-[80vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-primary/40 bg-white p-8 shadow-sm sm:p-10">
        <h1 className="text-center text-3xl font-bold">Create account</h1>
        <p className="mt-2 text-center text-sm text-ink/75">
          Join FreshLeaf and start shopping fresh
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="r-name"
              className="mb-1.5 block text-sm font-medium"
            >
              Name
            </label>
            <input
              id="r-name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Your full name"
              className="input-field"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-700">{errors.name}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="r-email"
              className="mb-1.5 block text-sm font-medium"
            >
              Email
            </label>
            <input
              id="r-email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@example.com"
              className="input-field"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700">{errors.email}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="r-photo"
              className="mb-1.5 block text-sm font-medium"
            >
              Photo URL
            </label>
            <input
              id="r-photo"
              value={form.photoURL}
              onChange={(e) => update("photoURL", e.target.value)}
              placeholder="https://example.com/photo.jpg"
              className="input-field"
            />
            {errors.photoURL && (
              <p className="mt-1 text-xs text-red-700">{errors.photoURL}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="r-password"
              className="mb-1.5 block text-sm font-medium"
            >
              Password
            </label>
            <input
              id="r-password"
              type="password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              placeholder="Uppercase, lowercase, 6+ characters"
              className="input-field"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-700">{errors.password}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="r-role"
              className="mb-1.5 block text-sm font-medium"
            >
              Register as
            </label>
            <select
              id="r-role"
              value={form.role}
              onChange={(e) => update("role", e.target.value)}
              className="input-field"
            >
              <option value="customer">Normal User</option>
              <option value="manager">Store Manager</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full"
          >
            {submitting ? "Creating account..." : "Register"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-ink/70">
          <span className="h-px flex-1 bg-primary/50" />
          or
          <span className="h-px flex-1 bg-primary/50" />
        </div>

        <GoogleButton
          role={form.role}
          onDone={(user) => router.push(dashboardPath(user.role))}
        />

        <p className="mt-6 text-center text-sm text-ink/80">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-leaf hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
