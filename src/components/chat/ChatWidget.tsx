"use client";

import { MotionConfig } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useState, type ComponentProps } from "react";
import ChatPanel from "./ChatPanel";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  // Kept here so closing the panel does not lose the conversation.
  const [messages, setMessages] = useState<ComponentProps<typeof ChatPanel>["messages"]>([]);

  return (
    <MotionConfig reducedMotion="user">
      {open ? (
        <ChatPanel messages={messages} onMessages={setMessages} onClose={() => setOpen(false)} />
      ) : (
        <button
          type="button"
          aria-label="Ask a question"
          className="btn btn-primary btn-lg max-sm:btn-square fixed right-4 bottom-4 z-40 shadow-lg"
          onClick={() => setOpen(true)}
        >
          <MessageCircle size={22} />
          <span className="max-sm:hidden">Ask a question</span>
        </button>
      )}
    </MotionConfig>
  );
}
