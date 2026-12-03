"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

export function WhatsAppShareBar() {
  const [shareUrl, setShareUrl] = useState("https://honhaarebikes.vercel.app/");
  const [pageTitle, setPageTitle] = useState(
    "Punjab & Pakistan Government Schemes 2026"
  );

  useEffect(() => {
    setShareUrl(window.location.href);
    if (document.title) {
      setPageTitle(document.title);
    }
  }, []);

  const waHref = `https://wa.me/?text=${encodeURIComponent(
    `${pageTitle} — Latest Update & Guide check karein: ${shareUrl}`
  )}`;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share this update on WhatsApp"
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg hover:bg-[#1ebd59] transition-transform hover:scale-105"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>Share Update on WhatsApp</span>
      </a>
    </div>
  );
}
