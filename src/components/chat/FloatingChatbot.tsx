"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Send, Sparkles, RotateCcw } from "lucide-react";
import { ResikMainMascot } from "@/components/characters/ResikCharacters";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Halo! Aku **Resi**, asisten chatbot **ResikAI**.\nTanya apa saja soal pemilahan sampah, pengolahan limbah rumah tangga, atau lokasi Bank Sampah & Dropbox B3!",
};

const QUICK_PROMPTS = [
  "Cara buang minyak jelantah?",
  "Popok bekas dibuang ke mana?",
  "Cara aman simpan baterai bekas",
  "Tips kompos organik di rumah",
];

function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return (
      <span key={lineIdx} className="block leading-relaxed">
        {parts.map((part, idx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={idx} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={idx}>{part}</span>;
        })}
      </span>
    );
  });
}

export default function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  async function sendMessage(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal membalas pesan.");
      }

      if (data.isDemoMode) {
        setIsDemoMode(true);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: "assistant",
          content: data.reply || "Maaf, saya belum bisa memproses pesan itu.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content:
            "Maaf, koneksi ke server sedang bermasalah. Silakan coba lagi beberapa saat.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  }

  return (
    <>
      {/* Chat Drawer / Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="fixed bottom-[164px] lg:bottom-28 right-4 lg:right-7 z-50 w-[calc(100vw-2rem)] sm:w-[390px] h-[500px] max-h-[68vh] rounded-[28px] bg-white shadow-[0_24px_64px_rgba(94,43,255,0.22)] border-2 border-[#5E2BFF]/20 flex flex-col overflow-hidden"
          >
            {/* Header in Image 2 Electric Purple + Main Mascot */}
            <div className="bg-gradient-to-r from-[#5E2BFF] to-[#7445FF] text-white px-4 py-3.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#A7ED0C] p-0.5 flex items-center justify-center relative shadow-md shrink-0">
                  <ResikMainMascot className="w-11 h-11" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#A7ED0C] ring-2 ring-[#5E2BFF]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-sm leading-tight">
                      Tanya Resi (ResikAI)
                    </h3>
                    <Sparkles className="w-3.5 h-3.5 text-[#A7ED0C]" />
                  </div>
                  <p className="text-[11px] text-white/85 font-medium">
                    {isDemoMode
                      ? "Asisten Limbah • Mode Demo"
                      : "Asisten Limbah Rumah Tangga"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Mulai ulang percakapan"
                  className="p-2 rounded-xl hover:bg-white/15 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  title="Tutup chat"
                  className="p-2 rounded-xl hover:bg-white/15 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages List */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F3F2F8]"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className={`flex items-end gap-2 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-full bg-[#EFE8FF] flex items-center justify-center shrink-0">
                        <ResikMainMascot className="w-7 h-7" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm ${
                        isUser
                          ? "bg-[#5E2BFF] text-white rounded-br-md"
                          : "bg-white text-[#1A1530] border border-[#5E2BFF]/12 rounded-bl-md"
                      }`}
                    >
                      {renderFormattedText(msg.content)}
                    </div>
                  </motion.div>
                );
              })}

              {/* Quick Suggestions */}
              {messages.length === 1 && !loading && (
                <div className="pt-1 flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <motion.button
                      key={prompt}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => sendMessage(prompt)}
                      className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-white text-[#5E2BFF] border border-[#5E2BFF]/20 hover:bg-[#A7ED0C] hover:text-[#1A1530] hover:border-[#A7ED0C] transition shadow-xs"
                    >
                      {prompt}
                    </motion.button>
                  ))}
                </div>
              )}

              {/* Typing indicator */}
              {loading && (
                <div className="flex items-end gap-2 justify-start">
                  <div className="w-7 h-7 rounded-full bg-[#EFE8FF] flex items-center justify-center shrink-0">
                    <ResikMainMascot className="w-7 h-7" />
                  </div>
                  <div className="bg-white border border-[#5E2BFF]/12 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5E2BFF] animate-bounce [animation-delay:-0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A7ED0C] animate-bounce [animation-delay:-0.1s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5E2BFF] animate-bounce" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 bg-white border-t border-[#5E2BFF]/10 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanya Resi soal limbah, B3, kompos..."
                className="flex-1 rounded-2xl bg-[#F3F2F8] px-4 py-2.5 text-xs text-[#1A1530] placeholder:text-[#6E6885] focus:outline-none focus:ring-2 focus:ring-[#5E2BFF]/40 transition"
              />
              <motion.button
                type="submit"
                disabled={loading || !input.trim()}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Kirim pesan"
                className="w-10 h-10 rounded-2xl bg-[#5E2BFF] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(94,43,255,0.34)] hover:bg-[#4718CC] disabled:opacity-50 transition shrink-0"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chatbot Logo Button featuring MAIN CHARACTER (Image 1) */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.09, y: -3, rotate: open ? 0 : -4 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? "Tutup chatbot ResikAI" : "Buka chatbot ResikAI"}
        className="fixed bottom-[98px] lg:bottom-7 right-4 lg:right-7 z-50 w-16 h-16 rounded-full bg-[#5E2BFF] text-white shadow-[0_14px_34px_rgba(94,43,255,0.45)] flex items-center justify-center ring-4 ring-[#A7ED0C] transition-colors"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span
              key="mascot"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative flex items-center justify-center w-full h-full"
            >
              <ResikMainMascot className="w-14 h-14 drop-shadow-sm" />
              <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-[#A7ED0C] text-[#1A1530] text-[9px] font-extrabold shadow-sm ring-2 ring-[#5E2BFF]">
                AI
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
