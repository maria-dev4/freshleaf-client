"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { LuBot, LuSend, LuShoppingCart, LuX } from "react-icons/lu";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/types";
import { getErrorMessage } from "@/lib/utils";

type Message = {
  role: "user" | "model";
  text: string;
  products?: Product[];
  error?: boolean;
  welcome?: boolean;
};

const welcome: Message = {
  role: "model",
  welcome: true,
  text: "Hi! I am the FreshLeaf Assistant. I can suggest groceries, plan a weekly list, help with meal ideas or find alternatives for out-of-stock items. What do you need today?",
};

const suggestions = [
  "Make a weekly grocery list for a family of 4",
  "What can I cook with chicken tonight?",
  "How much rice do I need for 5 people?",
  "Suggest an alternative to Hilsa Fish",
];

export default function ChatWidget() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, open]);

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;
    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    const history = next
      .filter((message) => !message.welcome && !message.error)
      .slice(-10)
      .map((message) => ({ role: message.role, text: message.text }));
    try {
      const res = await api.post("/ai/chat", { messages: history });
      setMessages((prev) => [
        ...prev,
        { role: "model", text: res.data.reply, products: res.data.products },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "model", text: getErrorMessage(error), error: true },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    send(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-label="FreshLeaf Assistant"
            className="mb-3 flex h-[32rem] max-h-[75vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-primary/50 bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between bg-leaf px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                  <LuBot size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold">FreshLeaf Assistant</p>
                  <p className="text-xs text-white/75">Your grocery helper</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
              >
                <LuX size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={
                    message.role === "user" ? "text-right" : "text-left"
                  }
                >
                  <p
                    className={`inline-block max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-left text-sm leading-relaxed ${
                      message.role === "user"
                        ? "bg-primary text-ink"
                        : message.error
                          ? "bg-red-100 text-red-900"
                          : "bg-white text-ink"
                    }`}
                  >
                    {message.text}
                  </p>
                  {message.products && message.products.length > 0 && (
                    <ul className="mt-2 space-y-2">
                      {message.products.map((product) => (
                        <li
                          key={product._id}
                          className="flex items-center gap-3 rounded-2xl border border-primary/40 bg-white p-2 text-left"
                        >
                          <Link
                            href={`/shop/${product._id}`}
                            className="shrink-0"
                          >
                            <img
                              src={product.image}
                              alt=""
                              className="h-12 w-12 rounded-xl object-cover"
                            />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <Link
                              href={`/shop/${product._id}`}
                              className="block truncate text-sm font-semibold hover:text-leaf"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs text-ink/75">
                              ৳{product.finalPrice} / {product.unit}
                              {product.stock <= 0 && " · Out of stock"}
                            </p>
                          </div>
                          <button
                            onClick={() => addToCart(product, null)}
                            disabled={product.stock <= 0}
                            aria-label={`Add ${product.name} to cart`}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-peach text-ink transition hover:bg-sun disabled:opacity-40"
                          >
                            <LuShoppingCart size={16} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {messages.length === 1 && user && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((item) => (
                    <button
                      key={item}
                      onClick={() => send(item)}
                      className="rounded-full border border-primary/60 bg-white px-3 py-1.5 text-left text-xs text-leaf transition hover:bg-mint"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div
                  className="inline-flex gap-1 rounded-2xl bg-white px-4 py-3"
                  aria-label="Assistant is typing"
                >
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      animate={{ y: [0, -4, 0] }}
                      transition={{
                        duration: 0.7,
                        repeat: Infinity,
                        delay: dot * 0.15,
                      }}
                      className="h-2 w-2 rounded-full bg-leaf-light"
                    />
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {user ? (
              <form
                onSubmit={submit}
                className="flex gap-2 border-t border-primary/40 bg-white p-3"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={500}
                  placeholder="Ask about groceries..."
                  aria-label="Message"
                  className="input-field !py-2.5"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-leaf text-white transition hover:bg-leaf-light disabled:opacity-50"
                >
                  <LuSend size={18} />
                </button>
              </form>
            ) : (
              <div className="border-t border-primary/40 bg-white p-4 text-center text-sm">
                <p className="text-ink/80">
                  Please login to chat with the assistant.
                </p>
                <Link href="/login" className="btn-primary mt-3 !py-2">
                  Login
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close assistant" : "Open FreshLeaf Assistant"}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-white shadow-xl transition hover:scale-105 hover:bg-leaf-light"
      >
        {open ? <LuX size={24} /> : <LuBot size={26} />}
      </button>
    </div>
  );
}
