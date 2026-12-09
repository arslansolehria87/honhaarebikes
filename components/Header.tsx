"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Phone, Search, Calendar, ShieldCheck } from "lucide-react";
import { BrandLogo, PakistanFlagSvg } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SITE_CONFIG } from "@/data/schemes";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Balloting Result", href: "/e-bike-balloting-result" },
  { label: "Honhaar Scholarship", href: "/honhaar-scholarship-2026" },
  { label: "E-Bike Scheme", href: "/e-bike-scheme-phase-3" },
  { label: "All Schemes", href: "/all-schemes" },
  { label: "Blog", href: "/blog" },
  { label: "Status Check", href: "/status-check" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      router.push("/all-schemes");
      return;
    }
    router.push(`/all-schemes?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top Thin Bar - #01411C, Height 35px */}
      <div className="bg-gov-primary text-white">
        <div className="mx-auto flex min-h-[35px] max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2">
            <PakistanFlagSvg className="h-3.5 w-5 shrink-0" />
            <span className="font-medium">
              Punjab &amp; Pakistan Schemes Guide | Sargodha, Punjab
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-white/95">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gov-gold" />
              December 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-gov-gold" />
              Official Helpline Info: {SITE_CONFIG.helplineReference}
            </span>
          </div>
        </div>
      </div>

      {/* Main Header: Logo Left, Search Right */}
      <div className="border-b border-gov-border bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="shrink-0" aria-label="Honhaar Ebikes Home">
            <BrandLogo />
          </Link>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex w-full max-w-md items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Any Scheme - Honhaar, E-Bike, Laptop..."
                className="h-10 pl-9 text-sm"
                aria-label="Search schemes"
              />
            </div>
            <Button type="submit" size="sm" className="h-10 px-4">
              Search
            </Button>
          </form>

          {/* Mobile Menu Trigger (Shadcn Sheet) */}
          <div className="flex items-center gap-2 lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col gap-5">
                <SheetHeader>
                  <SheetTitle>Honhaar Ebikes.com</SheetTitle>
                </SheetHeader>
                <form onSubmit={handleSearch} className="flex gap-2">
                  <Input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search scheme..."
                    className="h-10 text-sm"
                  />
                  <Button type="submit" size="sm" className="h-10">
                    Go
                  </Button>
                </form>
                <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                  {NAV_ITEMS.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "rounded-md px-3 py-2.5 text-base font-medium transition-colors",
                          active
                            ? "bg-gov-primary text-white"
                            : "text-gov-text hover:bg-gov-surface"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-auto rounded-md border border-gov-border bg-gov-surface p-3 text-xs text-gov-text">
                  <div className="flex items-center gap-1.5 font-semibold text-gov-primary">
                    <ShieldCheck className="h-4 w-4" />
                    Informational Portal
                  </div>
                  <p className="mt-1">
                    Not an official government site. Always verify &amp; apply on
                    official .gov.pk portals.
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Desktop Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="hidden lg:block border-b border-gov-border bg-gov-surface/70"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center px-3.5 py-2.5 text-sm font-semibold transition-colors border-b-2",
                      active
                        ? "border-gov-primary text-gov-primary bg-white"
                        : "border-transparent text-gov-text hover:text-gov-primary hover:bg-white/70"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <span className="text-xs font-medium text-gray-600">
            Informational Guide (Not Official Govt Site)
          </span>
        </div>
      </nav>
    </header>
  );
}
