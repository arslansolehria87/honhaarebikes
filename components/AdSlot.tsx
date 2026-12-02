import React from "react";

interface AdSlotProps {
  slotType: "header" | "in-article" | "sidebar";
  className?: string;
}

// Hidden before AdSense approval to prevent "Under Construction / Empty Ad Box" rejections.
// Once approved, replace return null with live <ins className="adsbygoogle" /> tags.
export function AdSlot({ slotType: _slotType, className: _className = "" }: AdSlotProps) {
  return null;
}
