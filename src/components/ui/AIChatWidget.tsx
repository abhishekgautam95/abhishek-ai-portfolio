"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, User, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticHover } from "@/components/ui/InteractiveMotion";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
}

interface AIChatWidgetProps {
  onThinkingChange: (thinking: boolean) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const QUICK_PROMPTS = [
  "What AI & agent projects has Abhishek built?",
  "Tell me about his Solana & Web3 work",
  "How does he approach teaching & mentoring?",
  "Is he open to hiring or collaboration?",
];

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: `Hi! I'm the AI assistant for ${PROFILE.name}. Ask me about his Agentic AI stack, Solana/Web3 builds, teaching work, or hiring availability.`,
};

export function AIChatWidget({
  onThinkingChange,
  open: controlledOpen,
  onOpenChange,
}: AIChatWidgetProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(open) : next;
    if (onOpenChange) {
      onOpenChange(resolved);
    } else {
      setInternalOpen(resolved);
    }
  };
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageCounterRef = useRef(1);

  // Sync thinking state to PortfolioShell -> AgentCanvas 3D Core pulse
  useEffect(() => {
    onThinkingChange(isLoading);
    return () => {
      onThinkingChange(false);
    };
  }, [isLoading, onThinkingChange]);

  // Auto-scroll chat feed & focus input when opened
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [open, messages]);

  // Escape closes popover cleanly
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (onOpenChange) {
          onOpenChange(false);
        } else {
          setInternalOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onOpenChange]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${messageCounterRef.current++}`,
      role: "user",
      content: text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== "welcome" && !m.isError)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${messageCounterRef.current++}`,
            role: "assistant",
            content:
              data.error ??
              "Something went wrong reaching the AI assistant. You can always email abhigautam954820@gmail.com.",
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${messageCounterRef.current++}`,
          role: "assistant",
          content: data.reply!,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${messageCounterRef.current++}`,
          role: "assistant",
          content:
            "Network error while contacting the assistant. Please try again shortly.",
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Ask AI about Abhishek"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex h-[min(520px,calc(100vh-7rem))] w-[min(370px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#06080f]/95 shadow-2xl shadow-black/80 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04]"
                  aria-hidden="true"
                >
                  <Sparkles
                    className={`h-4 w-4 transition-transform ${
                      isLoading ? "animate-pulse" : ""
                    }`}
                    style={{ color: "var(--accent)" }}
                  />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    Ask AI about Abhishek
                  </h2>
                  <p className="font-mono text-[10px] text-slate-400">
                    {isLoading ? "Thinking · 3D Core synced" : "Powered by Gemini 3.5 Flash-Lite"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      isUser ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                        isUser
                          ? "border-white/20 bg-white/10 text-slate-200"
                          : "border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--accent)]"
                      }`}
                    >
                      {isUser ? (
                        <User className="h-3.5 w-3.5" />
                      ) : (
                        <Bot className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div
                      className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        isUser
                          ? "bg-white/[0.12] text-white"
                          : msg.isError
                            ? "border border-amber-400/25 bg-amber-400/10 text-amber-100"
                            : "border border-white/[0.07] bg-white/[0.035] text-slate-200"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--accent)]"
                  >
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  <div className="inline-flex items-center gap-1.5 rounded-2xl border border-white/[0.07] bg-white/[0.035] px-3.5 py-3">
                    <span
                      className="h-1.5 w-1.5 animate-bounce rounded-full"
                      style={{
                        backgroundColor: "var(--accent)",
                        animationDelay: "0ms",
                      }}
                    />
                    <span
                      className="h-1.5 w-1.5 animate-bounce rounded-full"
                      style={{
                        backgroundColor: "var(--accent)",
                        animationDelay: "120ms",
                      }}
                    />
                    <span
                      className="h-1.5 w-1.5 animate-bounce rounded-full"
                      style={{
                        backgroundColor: "var(--accent)",
                        animationDelay: "240ms",
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Quick prompt chips shown on initial open */}
              {messages.length === 1 && !isLoading && (
                <div className="pt-2">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    Quick prompts
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((prompt) => (
                      <MagneticHover
                        key={prompt}
                        strength={6}
                        glowColor="rgba(0, 209, 255, 0.4)"
                        className="rounded-full"
                      >
                        <button
                          type="button"
                          onClick={() => void sendMessage(prompt)}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-left text-[11px] text-slate-300 transition-colors hover:border-[var(--accent)]/45 hover:bg-white/[0.07] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          {prompt}
                        </button>
                      </MagneticHover>
                    ))}
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/[0.08] bg-black/30 p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about projects, skills, hiring..."
                maxLength={1000}
                disabled={isLoading}
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[var(--accent)]/60 focus:outline-none disabled:opacity-60"
              />
              <MagneticHover
                strength={6}
                glowColor="rgba(20, 241, 149, 0.5)"
                className="rounded-xl"
              >
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-950 transition-transform disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  <Send className="h-4 w-4" />
                </button>
              </MagneticHover>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating trigger pill */}
      <MagneticHover
        shimmer
        strength={12}
        glowColor="rgba(20, 241, 149, 0.55)"
        className="rounded-full"
      >
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close AI assistant" : "Ask AI about Abhishek"}
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#06080f]/95 px-4 py-2.5 text-xs font-medium text-slate-100 shadow-lg shadow-black/70 backdrop-blur-xl transition-all hover:border-[#14f195]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14f195]"
          style={{
            boxShadow: open
              ? "0 0 28px color-mix(in srgb, var(--accent) 32%, transparent)"
              : undefined,
          }}
        >
          <Sparkles
            className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
            style={{ color: "var(--accent)" }}
            aria-hidden="true"
          />
          <span>{open ? "Close AI" : "Ask AI about Abhishek"}</span>
        </button>
      </MagneticHover>
    </div>
  );
}
