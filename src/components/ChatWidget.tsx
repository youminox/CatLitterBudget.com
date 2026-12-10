"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am the CatLitterBudget.com AI Advisor. Tell me the bag price and how many days each litter lasts in your home—I will calculate your real annual spend and recommend low-dust litters, boxes, or mats.",
      suggestedOptions: [
        "Compare $22 for 18 days vs $29 for 30 days",
        "Best low-dust clumping litter for 2 cats",
        "Stainless steel vs plastic litter box cost",
      ],
    },
  ]);

  const visitorIdRef = useRef<string>("clb-visitor");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("clb_visitor_id");
      if (stored) {
        visitorIdRef.current = stored;
      } else {
        const id = "clb-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("clb_visitor_id", id);
        visitorIdRef.current = id;
      }
    } catch {
      // ignore storage errors
    }

    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorIdRef.current,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "",
          message: msg,
        }),
      });
      const data = await res.json();
      if (data.session_id && !sessionId) setSessionId(data.session_id);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "I can help you compare two cat litters by bag price and real-world duration. Try entering your numbers in the 2-Litter Calculator!",
          suggestedOptions: Array.isArray(data.suggested_options) ? data.suggested_options : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup — please try again in a moment or use the 2-Litter Cost Calculator on this page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[480px] w-[340px] flex-col overflow-hidden rounded-2xl border border-[#dcd4c6] bg-white shadow-2xl sm:w-[375px]">
          <div className="flex items-center justify-between bg-[#173a2c] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">CatLitterBudget AI Advisor</p>
              <p className="text-[11px] text-[#bfd0c8]">Litter Cost &amp; Multi-Cat Helper (EN)</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#faf8f4] p-3.5 text-sm">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#173a2c] text-white"
                      : "border border-[#e5dfd3] bg-white text-[#171a1c]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" &&
                  m.suggestedOptions &&
                  m.suggestedOptions.length > 0 &&
                  idx === messages.length - 1 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.suggestedOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => sendMessage(opt)}
                          className="rounded-full border border-[#dcd4c6] bg-white px-2.5 py-1 text-[11px] font-medium text-[#173a2c] hover:bg-[#f2eee6] cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}
            {loading && (
              <div className="inline-block rounded-2xl border border-[#e5dfd3] bg-white px-3.5 py-2 text-xs text-[#525860]">
                Calculating litter budget...
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-[#e5dfd3] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about litter cost, dust, or boxes..."
              className="flex-1 rounded-xl border border-[#dcd4c6] px-3 py-2 text-sm outline-none focus:border-[#173a2c]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#173a2c] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#21523f] disabled:opacity-50 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#173a2c] px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:scale-[1.02] hover:bg-[#21523f] cursor-pointer"
        >
          <span>💬</span>
          <span>Ask Litter Budget AI</span>
        </button>
      )}
    </div>
  );
}
