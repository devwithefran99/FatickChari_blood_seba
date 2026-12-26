"use client";

import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";

type Message = { role: "user" | "assistant"; text: string };

const starters = [
  "Who can donate blood?",
  "How do I prepare before donating?",
  "What should I do after donating?",
];

// The server accepts 12 messages. An odd number keeps a visitor's question first.
const HISTORY = 11;

type Props = {
  messages: Message[];
  onMessages: (messages: Message[]) => void;
  onClose: () => void;
};

export default function ChatPanel({ messages, onMessages, onClose }: Props) {
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const ask = useMutation({
    mutationFn: (history: Message[]) =>
      api<{ text: string }>("/chat", {
        method: "POST",
        body: { messages: history.slice(-HISTORY) },
        auth: false,
      }),
    onSuccess: ({ text }, history) => onMessages([...history, { role: "assistant", text }]),
  });

  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, ask.isPending, ask.isError]);

  const send = (text: string) => {
    const question = text.trim();
    if (!question || ask.isPending) return;
    // A question that failed is replaced, so two questions never follow each other.
    const answered = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;
    const history: Message[] = [...answered, { role: "user", text: question }];
    onMessages(history);
    setDraft("");
    ask.mutate(history);
  };

  return (
    <motion.section
      role="dialog"
      aria-label="Blood donation assistant"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="border-base-300 bg-base-100 rounded-box fixed right-4 bottom-4 z-40 flex h-[min(34rem,calc(100dvh-2rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden border shadow-xl"
    >
      <header className="bg-primary flex items-center justify-between px-4 py-3 text-white">
        <h2 className="text-lg font-bold">Ask about blood donation</h2>
        <button
          type="button"
          className="grid size-9 place-items-center rounded-lg hover:bg-white/15"
          aria-label="Close assistant"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </header>

      <div ref={listRef} className="flex-1 overflow-y-auto p-4" aria-live="polite">
        {!messages.length && (
          <div className="grid gap-2">
            <p className="mb-1">Ask in English or Bangla, or start with one of these:</p>
            {starters.map((starter) => (
              <button
                key={starter}
                type="button"
                className="border-base-300 hover:border-primary rounded-lg border px-3 py-2 text-left"
                onClick={() => send(starter)}
              >
                {starter}
              </button>
            ))}
          </div>
        )}
        <ul className="grid gap-3">
          {messages.map((message, index) => (
            <li
              key={index}
              className={`w-fit max-w-[85%] rounded-xl px-3.5 py-2.5 break-words whitespace-pre-line ${
                message.role === "user" ? "bg-primary ml-auto text-white" : "bg-base-200"
              }`}
            >
              {message.text}
            </li>
          ))}
        </ul>
        {ask.isPending && <p className="mt-3">Writing an answer...</p>}
        {ask.isError && (
          <p role="alert" className="text-error mt-3">
            {ask.error.message}
          </p>
        )}
      </div>

      <form
        className="border-base-300 border-t p-3"
        onSubmit={(event) => {
          event.preventDefault();
          send(draft);
        }}
      >
        <div className="flex gap-2">
          <input
            ref={inputRef}
            className="input flex-1"
            aria-label="Your question"
            placeholder="Type your question"
            maxLength={500}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button
            className="btn btn-primary btn-square"
            aria-label="Send question"
            disabled={!draft.trim() || ask.isPending}
          >
            <Send size={18} />
          </button>
        </div>
        <p className="mt-2 text-xs opacity-75">
          AI answers can be wrong. Ask a doctor or blood bank about your own health.
        </p>
      </form>
    </motion.section>
  );
}
