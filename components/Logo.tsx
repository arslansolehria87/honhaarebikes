import React from "react";

export function PakistanFlagSvg({ className = "h-4 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 24"
      className={className}
      aria-label="Flag of Pakistan"
      role="img"
    >
      <rect width="36" height="24" rx="2" fill="#01411C" />
      <rect width="9" height="24" rx="1" fill="#FFFFFF" />
      <circle cx="22.5" cy="12" r="6.2" fill="#FFFFFF" />
      <circle cx="24.2" cy="10.8" r="5.2" fill="#01411C" />
      <polygon
        points="24.8,7.8 25.5,9.7 27.5,9.7 25.9,10.9 26.5,12.8 24.8,11.6 23.1,12.8 23.7,10.9 22.1,9.7 24.1,9.7"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="HonhaarBikeUpdate Logo"
        className="shrink-0"
      >
        <circle
          cx="20"
          cy="20"
          r="19"
          fill={light ? "#FFFFFF" : "#01411C"}
          stroke="#C9A227"
          strokeWidth="2"
        />
        <path
          d="M13 11V29M27 11V29M13 20H27"
          stroke={light ? "#01411C" : "#FFFFFF"}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="font-heading text-lg sm:text-xl font-bold tracking-tight">
          <span className={light ? "text-white" : "text-gov-primary"}>
            HonhaarBikeUpdate
          </span>
          <span className="text-gov-gold">.com</span>
        </span>
        <span
          className={`text-[11px] font-medium ${
            light ? "text-white/80" : "text-gray-500"
          }`}
        >
          Sarkari Schemes Info Portal
        </span>
      </div>
    </div>
  );
}
