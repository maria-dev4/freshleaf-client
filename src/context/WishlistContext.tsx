"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { getErrorMessage } from "@/lib/utils";
import { Product } from "@/lib/types";
import { useAuth } from "./AuthContext";

type WishlistValue = {
  count: number;
  has: (id: string) => boolean;
  toggle: (product: Product) => Promise<void>;
};

const WishlistContext = createContext<WishlistValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    if (user?.role !== "customer") {
      setIds([]);
      return;
    }
    api
      .get("/wishlist")
      .then((res) => setIds(res.data.products.map((item: Product) => item._id)))
      .catch(() => setIds([]));
  }, [user]);

  const toggle = async (product: Product) => {
    if (!user) {
      toast.error("Please login to use your wishlist");
      const back = window.location.pathname + window.location.search;
      router.push(`/login?redirect=${encodeURIComponent(back)}`);
      return;
    }
    if (user.role !== "customer") {
      toast.error("Wishlist is available for customers only");
      return;
    }
    const wished = ids.includes(product._id);
    setIds((prev) =>
      wished ? prev.filter((id) => id !== product._id) : [...prev, product._id],
    );
    try {
      if (wished) {
        await api.delete(`/wishlist/${product._id}`);
      } else {
        await api.post(`/wishlist/${product._id}`);
      }
      toast.success(wished ? "Removed from wishlist" : "Added to wishlist");
    } catch (error) {
      setIds((prev) =>
        wished
          ? [...prev, product._id]
          : prev.filter((id) => id !== product._id),
      );
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <WishlistContext.Provider
      value={{ count: ids.length, has: (id) => ids.includes(id), toggle }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }
  return context;
}
