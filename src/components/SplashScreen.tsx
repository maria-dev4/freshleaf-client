"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

export default function SplashScreen() {
  const { loading } = useAuth();
  const [minPassed, setMinPassed] = useState(false);
  const [forceHide, setForceHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinPassed(true), 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setForceHide(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const visible = (loading || !minPassed) && !forceHide;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading FreshLeaf"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <img src="/icon2.svg" alt="" className="h-20 w-20 animate-pulse" />
          <p className="font-heading text-2xl font-bold text-leaf">FreshLeaf</p>
          <div className="h-1.5 w-44 overflow-hidden rounded-full bg-secondary">
            <div className="skeleton h-full w-full !rounded-full" />
          </div>
          <p className="text-sm font-medium text-leaf-light">
            Loading fresh groceries...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
