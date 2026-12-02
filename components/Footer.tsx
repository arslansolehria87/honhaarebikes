import React from "react";
import Link from "next/link";
import { Facebook, MessageCircle, Youtube, ShieldAlert } from "lucide-react";
import { BrandLogo } from "@/components/Logo";
import { SITE_CONFIG } from "@/data/schemes";

export function Footer() {
  return (
    <footer className="bg-gov-primary text-white mt-12">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: About */}
          <div className="space-y-4">
            <BrandLogo light />
            <p className="text-sm text-white/85 leading-relaxed">
              Sarkari Schemes Ki Sab Se Tez Aur Sachi Update — helping students
              and families in Punjab &amp; Pakistan access verified guides.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading text-base font-bold text-gov-gold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <Link href="/" className="hover:text-gov-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/honhaar-scholarship-2026"
                  className="hover:text-gov-gold transition-colors"
                >
                  Honhaar Scholarship 2026
                </Link>
              </li>
              <li>
                <Link
                  href="/e-bike-scheme-phase-3"
                  className="hover:text-gov-gold transition-colors"
                >
                  E-Bike Scheme Phase 3
                </Link>
              </li>
              <li>
                <Link
                  href="/all-schemes"
                  className="hover:text-gov-gold transition-colors"
                >
                  All Schemes
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-gov-gold transition-colors"
                >
                  Blog &amp; News Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/status-check"
                  className="hover:text-gov-gold transition-colors"
                >
                  Status Check Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="font-heading text-base font-bold text-gov-gold mb-4">
              Legal &amp; Trust
            </h4>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-gov-gold transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-gov-gold transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="hover:text-gov-gold transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-gov-gold transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="hover:text-gov-gold transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <h4 className="font-heading text-base font-bold text-gov-gold mb-4">
              Follow Us
            </h4>
            <p className="text-sm text-white/85 mb-4">
              Join our official student community channels for instant scheme
              alerts.
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={SITE_CONFIG.whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-2 hover:bg-gov-secondary transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gov-gold" />
                Join WhatsApp Channel
              </a>
              <a
                href={SITE_CONFIG.facebookPage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-2 hover:bg-gov-secondary transition-colors"
              >
                <Facebook className="h-4 w-4 text-gov-gold" />
                Facebook Page
              </a>
              <a
                href={SITE_CONFIG.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-2 hover:bg-gov-secondary transition-colors"
              >
                <Youtube className="h-4 w-4 text-gov-gold" />
                YouTube Video Guides
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/15 bg-[#013215]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-white/85 sm:flex-row sm:text-left">
          <p>
            Copyright 2026 {SITE_CONFIG.domain} - All Rights Reserved.
          </p>
          <p className="flex items-center gap-1.5 text-gov-gold font-medium">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            Disclaimer: This is not a government website. Informational portal
            only.
          </p>
        </div>
      </div>
    </footer>
  );
}
