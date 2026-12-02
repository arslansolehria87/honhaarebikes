"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("hbu_cookie_consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("hbu_cookie_consent", "accepted");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-lg border border-gov-border bg-white p-4 shadow-xl sm:flex sm:items-center sm:justify-between sm:gap-4">
      <div className="flex items-start gap-3 text-sm text-gov-text">
        <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-gov-primary" />
        <p>
          We use essential cookies and Google AdSense technologies to improve
          your browsing experience. Read our{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-gov-primary underline"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
      <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
        <Button size="sm" onClick={accept}>
          Accept
        </Button>
      </div>
    </div>
  );
}
