"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";
import { BREAKING_NEWS } from "@/data/schemes";

export function BreakingTicker() {
  const [paused, setPaused] = useState(false);
  const tickerText = BREAKING_NEWS.join("   •   ");

  return (
    <div
      className="w-full bg-gov-alert text-white border-b border-red-800 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto flex max-w-7xl items-center">
        <div className="z-10 flex shrink-0 items-center gap-1.5 bg-red-900 px-3 py-2 text-xs font-bold uppercase tracking-wider">
          <Megaphone className="h-3.5 w-3.5" />
          <span>BREAKING</span>
        </div>
        <div className="relative flex-1 overflow-hidden py-2">
          <motion.div
            className="flex whitespace-nowrap text-sm font-medium"
            animate={paused ? undefined : { x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 32,
            }}
          >
            <span className="pr-12">{tickerText}</span>
            <span className="pr-12" aria-hidden="true">
              {tickerText}
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
