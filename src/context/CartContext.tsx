"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { flyToCart } from "@/lib/flyToCart";
import { getErrorMessage } from "@/lib/utils";
import { CartItem, Product } from "@/lib/types";
import { useAuth } from "./AuthContext";

type CartState = { items: CartItem[]; count: number; total: number };

type CartValue = CartState & {
  loading: boolean;
  addToCart: (
    product: Product,
    source?: HTMLElement | null,
    quantity?: number,
  ) => Promise<boolean>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refresh: () => Promise<void>;
};

const emptyCart: CartState = { items: [], count: 0, total: 0 };
const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const [state, setState] = useState<CartState>(emptyCart);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user || user.role !== "customer") {
      setState(emptyCart);
      return;
    }
    setLoading(true);
    try {
      const res = await api.get("/cart");
      setState(res.data);
    } catch {
      setState(emptyCart);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const ensureCustomer = () => {
    if (!user) {
      toast.error("Please login to add items to your cart");
      const back = window.location.pathname + window.location.search;
      router.push(`/login?redirect=${encodeURIComponent(back)}`);
      return false;
    }
    if (user.role !== "customer") {
      toast.error("Only customers can use the cart");
      return false;
    }
    return true;
  };

  const addToCart = async (
    product: Product,
    source?: HTMLElement | null,
    quantity = 1,
  ) => {
    if (!ensureCustomer()) return false;
    if (product.stock <= 0) {
      toast.error("This product is out of stock");
      return false;
    }
    try {
      const res = await api.post("/cart/add", {
        productId: product._id,
        quantity,
      });
      flyToCart(source ?? null);
      setState(res.data);
      toast.success(`${product.name} added to cart`);
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error));
      return false;
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    try {
      const res = await api.patch(`/cart/${productId}`, { quantity });
      setState(res.data);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const removeItem = async (productId: string) => {
    try {
      const res = await api.delete(`/cart/${productId}`);
      setState(res.data);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const clearCart = async () => {
    try {
      const res = await api.delete("/cart");
      setState(res.data);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <CartContext.Provider
      value={{
        ...state,
        loading,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        refresh,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
