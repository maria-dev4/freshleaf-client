"use client";

import { FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { LuUserRound } from "react-icons/lu";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { roleLabels } from "@/lib/dashboardLinks";
import { getErrorMessage } from "@/lib/utils";

export default function ProfileForm() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL ?? "");
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      toast.error("Name must be at least 2 characters");
      return;
    }
    setSaving(true);
    try {
      const res = await api.patch("/profile", {
        name: name.trim(),
        photoURL: photoURL.trim(),
      });
      updateUser(res.data.user);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">My Profile</h1>
      <p className="mt-1 text-ink/80">
        View and update your personal information.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[18rem_1fr]">
        <div className="flex flex-col items-center rounded-3xl border border-primary/40 bg-white p-6 text-center">
          <span className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-primary bg-mint text-leaf">
            {photoURL ? (
              <img
                src={photoURL}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            ) : (
              <LuUserRound size={48} />
            )}
          </span>
          <p className="mt-4 text-lg font-semibold">{user.name}</p>
          <p className="text-sm text-ink/75">{user.email}</p>
          <span className="mt-3 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-leaf">
            {roleLabels[user.role]}
          </span>
          {user.role === "manager" && (
            <p className="mt-3 text-sm text-ink/80">Store: {user.storeName}</p>
          )}
        </div>

        <form
          onSubmit={submit}
          className="space-y-5 rounded-3xl border border-primary/40 bg-white p-6"
        >
          <div>
            <label
              htmlFor="p-name"
              className="mb-1.5 block text-sm font-medium"
            >
              Name
            </label>
            <input
              id="p-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label
              htmlFor="p-email"
              className="mb-1.5 block text-sm font-medium"
            >
              Email
            </label>
            <input
              id="p-email"
              value={user.email}
              disabled
              className="input-field opacity-70"
            />
          </div>
          <div>
            <label
              htmlFor="p-photo"
              className="mb-1.5 block text-sm font-medium"
            >
              Photo URL
            </label>
            <input
              id="p-photo"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="https://example.com/photo.jpg"
              className="input-field"
            />
          </div>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? "Saving..." : "Save changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
