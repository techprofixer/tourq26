"use client";

import dynamic from "next/dynamic";

// Loaded after hydration so the chat/markdown code stays out of the initial public bundle.
const FloatingWhatsApp = dynamic(() => import("@/components/FloatingWhatsApp"), { ssr: false });
const FloatingChatWidget = dynamic(() => import("@/components/FloatingChatWidget"), { ssr: false });

export default function FloatingWidgets({ whatsapp, chat }: { whatsapp: boolean; chat: boolean }) {
  return (
    <>
      {whatsapp ? <FloatingWhatsApp /> : null}
      {chat ? <FloatingChatWidget /> : null}
    </>
  );
}
