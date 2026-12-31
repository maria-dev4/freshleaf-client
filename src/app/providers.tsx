"use client";

import { ReactNode } from "react";
import { ToastBar, Toaster, toast } from "react-hot-toast";
import { LuX } from "react-icons/lu";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import SplashScreen from "@/components/SplashScreen";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <GoogleOAuthProvider
      clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? ""}
      locale="en"
    >
      <AuthProvider>
        <SplashScreen />
        <CartProvider>
          <WishlistProvider>
            {children}
            <Toaster position="top-right" toastOptions={{ duration: 3500 }}>
              {(t) => (
                <ToastBar toast={t}>
                  {({ icon, message }) => (
                    <>
                      {icon}
                      {message}
                      {t.type !== "loading" && (
                        <button
                          type="button"
                          onClick={() => toast.dismiss(t.id)}
                          aria-label="Close notification"
                          className="ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ink/70 transition hover:bg-mint hover:text-leaf"
                        >
                          <LuX size={14} />
                        </button>
                      )}
                    </>
                  )}
                </ToastBar>
              )}
            </Toaster>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}
