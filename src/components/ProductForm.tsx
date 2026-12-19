"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { LuImagePlus } from "react-icons/lu";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { HERO_CATEGORIES } from "@/lib/categories";
import { Product } from "@/lib/types";
import { getErrorMessage } from "@/lib/utils";

type Errors = Partial<
  Record<
    | "name"
    | "description"
    | "unit"
    | "price"
    | "discountPrice"
    | "stock"
    | "image",
    string
  >
>;

const blank = {
  name: "",
  description: "",
  category: HERO_CATEGORIES[0].name,
  unit: "",
  price: "",
  discountPrice: "",
  stock: "",
};

export default function ProductForm({
  initial,
  submitLabel,
  onSaved,
}: {
  initial?: Product;
  submitLabel: string;
  onSaved: () => void;
}) {
  const { user } = useAuth();
  const [form, setForm] = useState(
    initial
      ? {
          name: initial.name,
          description: initial.description,
          category: initial.category,
          unit: initial.unit,
          price: String(initial.price),
          discountPrice: initial.discountPrice
            ? String(initial.discountPrice)
            : "",
          stock: String(initial.stock),
        }
      : blank,
  );
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(initial?.image ?? "");
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const pickImage = (event: ChangeEvent<HTMLInputElement>) => {
    const chosen = event.target.files?.[0];
    if (!chosen) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(chosen.type)) {
      toast.error("Only JPG, PNG or WEBP images are allowed");
      return;
    }
    if (chosen.size > 4 * 1024 * 1024) {
      toast.error("Image must be smaller than 4 MB");
      return;
    }
    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
    setErrors((prev) => ({ ...prev, image: undefined }));
  };

  const validate = () => {
    const found: Errors = {};
    const price = Number(form.price);
    const discount = Number(form.discountPrice || 0);
    const stock = Number(form.stock);
    if (form.name.trim().length < 2) found.name = "Enter the product name";
    if (form.description.trim().length < 10)
      found.description = "Write at least 10 characters";
    if (!form.unit.trim()) found.unit = "Enter a unit, for example 1 kg";
    if (!(price > 0)) found.price = "Price must be greater than 0";
    if (discount < 0 || (discount > 0 && discount >= price)) {
      found.discountPrice = "Discounted price must be less than the price";
    }
    if (form.stock === "" || !Number.isInteger(stock) || stock < 0) {
      found.stock = "Enter a stock quantity of 0 or more";
    }
    if (!file && !initial?.image) found.image = "Please upload a product image";
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      let image = initial?.image ?? "";
      if (file) {
        const body = new FormData();
        body.append("image", file);
        const uploaded = await api.post("/upload", body);
        image = uploaded.data.url;
      }
      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        image,
        category: form.category,
        unit: form.unit.trim(),
        price: Number(form.price),
        discountPrice: Number(form.discountPrice || 0),
        stock: Number(form.stock),
      };
      if (initial) {
        await api.put(`/products/${initial._id}`, payload);
        toast.success("Product updated successfully");
      } else {
        await api.post("/products", payload);
        toast.success("Product added successfully");
      }
      onSaved();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const fieldError = (key: keyof Errors) =>
    errors[key] ? (
      <p className="mt-1 text-xs text-red-700">{errors[key]}</p>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="pf-name" className="mb-1.5 block text-sm font-medium">
            Product name
          </label>
          <input
            id="pf-name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="input-field"
          />
          {fieldError("name")}
        </div>
        <div>
          <label
            htmlFor="pf-store"
            className="mb-1.5 block text-sm font-medium"
          >
            Store name
          </label>
          <input
            id="pf-store"
            value={initial?.storeName ?? user?.storeName ?? ""}
            disabled
            className="input-field opacity-70"
          />
        </div>
        <div>
          <label
            htmlFor="pf-category"
            className="mb-1.5 block text-sm font-medium"
          >
            Category
          </label>
          <select
            id="pf-category"
            value={form.category}
            onChange={(e) => update("category", e.target.value)}
            className="input-field"
          >
            {HERO_CATEGORIES.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pf-unit" className="mb-1.5 block text-sm font-medium">
            Unit
          </label>
          <input
            id="pf-unit"
            value={form.unit}
            onChange={(e) => update("unit", e.target.value)}
            placeholder="1 kg, 12 pcs, 500 ml"
            className="input-field"
          />
          {fieldError("unit")}
        </div>
        <div>
          <label
            htmlFor="pf-price"
            className="mb-1.5 block text-sm font-medium"
          >
            Price (৳)
          </label>
          <input
            id="pf-price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(e) => update("price", e.target.value)}
            className="input-field"
          />
          {fieldError("price")}
        </div>
        <div>
          <label
            htmlFor="pf-discount"
            className="mb-1.5 block text-sm font-medium"
          >
            Discounted price (৳, optional)
          </label>
          <input
            id="pf-discount"
            type="number"
            min="0"
            step="0.01"
            value={form.discountPrice}
            onChange={(e) => update("discountPrice", e.target.value)}
            className="input-field"
          />
          {fieldError("discountPrice")}
        </div>
        <div>
          <label
            htmlFor="pf-stock"
            className="mb-1.5 block text-sm font-medium"
          >
            Available stock
          </label>
          <input
            id="pf-stock"
            type="number"
            min="0"
            step="1"
            value={form.stock}
            onChange={(e) => update("stock", e.target.value)}
            className="input-field"
          />
          {fieldError("stock")}
        </div>
        <div>
          <label
            htmlFor="pf-image"
            className="mb-1.5 block text-sm font-medium"
          >
            Product image
          </label>
          <label
            htmlFor="pf-image"
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-leaf-light bg-white p-2 transition hover:bg-mint"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-mint text-leaf">
              {preview ? (
                <img
                  src={preview}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                <LuImagePlus size={22} />
              )}
            </span>
            <span className="text-sm text-ink/80">
              {file
                ? file.name
                : preview
                  ? "Click to change image"
                  : "Click to upload (JPG, PNG, WEBP)"}
            </span>
          </label>
          <input
            id="pf-image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={pickImage}
            className="sr-only"
          />
          {fieldError("image")}
        </div>
      </div>

      <div>
        <label
          htmlFor="pf-description"
          className="mb-1.5 block text-sm font-medium"
        >
          Description
        </label>
        <textarea
          id="pf-description"
          rows={4}
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          className="input-field"
        />
        {fieldError("description")}
      </div>

      <button
        type="submit"
        disabled={saving}
        className="btn-primary w-full sm:w-auto sm:px-10"
      >
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
