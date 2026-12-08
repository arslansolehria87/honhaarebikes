"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  GraduationCap,
  Bike,
  CheckCircle2,
  ShieldCheck,
  Clock,
  BookOpen,
  PlayCircle,
  Bell,
} from "lucide-react";
import { SCHEMES } from "@/data/schemes";
import { BLOG_POSTS } from "@/data/blog-posts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AdSlot } from "@/components/AdSlot";
import { StatusCheckTool } from "@/components/StatusCheckTool";
import { SchemeEligibilityFinder } from "@/components/SchemeEligibilityFinder";
import { useToast } from "@/components/ui/use-toast";

const POPULAR_TAGS = ["Honhaar", "E-Bike", "Laptop", "Apni Chhat"];

export function HomeClient() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const filteredSchemes = SCHEMES.filter((scheme) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      scheme.title.toLowerCase().includes(q) ||
      scheme.shortDescription.toLowerCase().includes(q) ||
      scheme.category.toLowerCase().includes(q) ||
      scheme.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    toast({
      title: "Subscribed Successfully!",
      description: `Scheme alerts will be sent to ${newsletterEmail}.`,
    });
    setNewsletterEmail("");
  };

  return (
    <div className="bg-white">
      {/* HERO SECTION: 2 Large Cards Side by Side */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-6">
        <div className="mb-6 text-center">
          <h1 className="font-heading text-[28px] md:text-[36px] font-bold leading-tight text-black">
            Punjab &amp; Pakistan Government Schemes 2026
          </h1>
          <p className="mt-2 text-base md:text-lg text-gov-text">
            Verified, step-by-step updates for{" "}
            <strong className="text-gov-primary">Honhaar Scholarship 2026</strong>{" "}
            and{" "}
            <strong className="text-gov-primary">
              CM Punjab E-Bike Scheme Phase 3
            </strong>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left Hero Card: Honhaar Scholarship 2026 */}
          <motion.div
            whileHover={{ y: -7 }}
            transition={{ duration: 0.25 }}
            className="h-full"
          >
            <Card className="group flex h-full flex-col overflow-hidden border-2 border-gov-primary/15 shadow-md">
              <div className="relative h-56 w-full overflow-hidden bg-gov-primary/10">
                <Image
                  src="/images/honhaar-scholarship.jpg"
                  alt="Honhaar Scholarship 2026 Pakistani university students happy"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
                <div className="absolute left-3 top-3">
                  <Badge variant="open">Open / Active</Badge>
                </div>
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gov-primary">
                  <GraduationCap className="h-4 w-4 text-gov-gold" />
                  Education Priority #1
                </div>
                <CardTitle className="text-2xl font-bold text-black">
                  Honhaar Scholarship 2026
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 space-y-2 text-base text-gov-text">
                <p className="font-semibold text-gov-primary">
                  100% Tuition Fee Free • 50,000 Scholarships
                </p>
                <p className="text-sm text-gray-600">
                  Income Limit: Below Rs 350,000/month • Last Date: 9 November
                  2026 (Verification Active)
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" size="lg">
                  <Link href="/honhaar-scholarship-2026">
                    Apply Now Check Karein
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>

          {/* Right Hero Card: CM Punjab E-Bike Scheme Phase 3 */}
          <motion.div
            whileHover={{ y: -7 }}
            transition={{ duration: 0.25 }}
            className="h-full"
          >
            <Card className="group flex h-full flex-col overflow-hidden border-2 border-gov-primary/15 shadow-md">
              <div className="relative h-56 w-full overflow-hidden bg-gov-primary/10">
                <Image
                  src="/images/ebike-scooty.jpg"
                  alt="CM Punjab E-Bike Scheme Phase 3 Pink and Black Electric Scooty"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
                <div className="absolute left-3 top-3">
                  <Badge variant="soon">Distribution 15 Dec 2026</Badge>
                </div>
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gov-primary">
                  <Bike className="h-4 w-4 text-gov-gold" />
                  December 2026 Update #2
                </div>
                <CardTitle className="text-2xl font-bold text-black">
                  CM Punjab E-Bike Scheme Phase 3
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 space-y-2 text-base text-gov-text">
                <p className="font-semibold text-gov-primary">
                  100,000 E-Bikes • Rs 3,028 Monthly • No Down Payment
                </p>
                <p className="text-sm text-gray-600">
                  Rs 199,000 Price with Rs 90,000 Govt Subsidy • Distribution 15
                  December 2026
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" size="lg">
                  <Link href="/e-bike-scheme-phase-3">
                    Status Check Karein
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>

        {/* Ad Slot after Header/Hero */}
        <AdSlot slotType="header" className="mt-8" />
      </section>

      {/* CENTER SEARCH SECTION */}
      <section className="bg-gov-surface/70 border-y border-gov-border py-8 px-4">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <h2 className="font-heading text-[22px] md:text-[28px] font-bold text-black">
            Search Any Government Scheme Update
          </h2>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Any Scheme - Honhaar, E-Bike, Laptop..."
                className="h-12 pl-11 bg-white"
              />
            </div>
            <Button
              type="button"
              size="lg"
              onClick={() => {
                const el = document.getElementById("latest-updates");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Search
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="font-medium text-gray-600">Popular Searches:</span>
            {POPULAR_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="focus:outline-none"
              >
                <Badge variant="outline" className="cursor-pointer px-3 py-1">
                  {tag}
                </Badge>
              </button>
            ))}
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs font-semibold text-gov-alert underline ml-2"
              >
                Clear Filter
              </button>
            )}
          </div>
        </div>
      </section>

      {/* LATEST SARKARI UPDATES - 6 SCHEME CARDS */}
      <section id="latest-updates" className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-gov-border pb-4">
          <div>
            <h2 className="font-heading text-[24px] md:text-[28px] font-bold text-black">
              Latest Sarkari Updates - December 2026
            </h2>
            <p className="text-sm text-gray-600">
              Verified guides for Punjab &amp; Federal schemes with official
              portal links.
            </p>
          </div>
          <Link
            href="/all-schemes"
            className="text-sm font-bold text-gov-primary hover:underline inline-flex items-center gap-1"
          >
            View All Schemes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSchemes.map((scheme, index) => (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
              whileHover={{ y: -7 }}
            >
              <Card className="group flex h-full flex-col overflow-hidden shadow-sm">
                <div className="relative h-48 w-full overflow-hidden bg-gov-surface">
                  <Image
                    src={scheme.image}
                    alt={scheme.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <Badge variant={scheme.statusVariant}>{scheme.status}</Badge>
                    <span className="text-xs text-gray-500">{scheme.date}</span>
                  </div>
                  <CardTitle className="text-xl">{scheme.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-gov-text line-clamp-2">
                    {scheme.shortDescription}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="default" className="w-full">
                    <Link href={scheme.slug}>
                      Read More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATUS CHECK TOOL SECTION (NO ADS ON THIS SECTION) */}
      <section className="bg-gov-surface/50 border-y border-gov-border py-12 px-4">
        <StatusCheckTool />
      </section>

      {/* ALL-IN-ONE SCHEME ELIGIBILITY FINDER */}
      <SchemeEligibilityFinder />

      {/* LATEST NEWS & BLOG GUIDES */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-gov-border pb-4">
          <div>
            <h2 className="font-heading text-[24px] md:text-[28px] font-bold text-black">
              Latest News &amp; Detailed Blog Guides
            </h2>
            <p className="text-sm text-gray-600">
              Rashan Card, Kisan Card, Himmat Card, Dhee Rani, Honhaar Merit &amp; E-Bike Guides.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-sm font-bold text-gov-primary hover:underline inline-flex items-center gap-1"
          >
            View All {BLOG_POSTS.length} Articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <motion.div
              key={post.slug}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <Card className="flex h-full flex-col justify-between overflow-hidden border border-gov-border/80 bg-white shadow-sm transition-all duration-300 group-hover:border-gov-primary/40 group-hover:shadow-xl">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-gov-primary/10">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute left-3 top-3">
                      <Badge className="bg-white/95 text-gov-primary shadow-sm">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base leading-snug text-black transition-colors group-hover:text-gov-primary">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-xs text-gov-text line-clamp-3">{post.excerpt}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm" className="w-full group-hover:bg-gov-primary group-hover:text-white transition-colors">
                      Read Article <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardFooter>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US + VIDEO GUIDE + NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4 py-12 space-y-12">
        <div>
          <h2 className="font-heading text-[24px] md:text-[28px] font-bold text-black text-center mb-8">
            Why Students Trust Honhaar Ebikes.com
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="p-6 space-y-2">
                <ShieldCheck className="h-8 w-8 text-gov-primary" />
                <h3 className="font-heading text-lg font-semibold text-black">
                  100% Privacy &amp; Scam-Free
                </h3>
                <p className="text-sm text-gov-text">
                  We never collect CNICs or passwords. Every guide links directly
                  to verified official .gov.pk portals.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-2">
                <BookOpen className="h-8 w-8 text-gov-primary" />
                <h3 className="font-heading text-lg font-semibold text-black">
                  Simple English + Urdu Guides
                </h3>
                <p className="text-sm text-gov-text">
                  Built by University of Sargodha students so every applicant
                  understands documents, eligibility, and deadlines clearly.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-2">
                <Clock className="h-8 w-8 text-gov-primary" />
                <h3 className="font-heading text-lg font-semibold text-black">
                  Fast December 2026 Updates
                </h3>
                <p className="text-sm text-gov-text">
                  Instant alerts on Honhaar Scholarship merit lists and CM Punjab
                  E-Bike Phase 3 distribution schedules.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Video Guide + Newsletter Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="border-gov-border">
            <CardHeader>
              <div className="flex items-center gap-2 text-gov-primary font-semibold text-sm">
                <PlayCircle className="h-5 w-5" />
                Step-by-Step Video Walkthrough
              </div>
              <CardTitle>How to Apply Safely on Official Portals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gov-text">
              <div className="flex aspect-video items-center justify-center rounded-lg border border-gov-border bg-gov-primary/5 p-6 text-center">
                <div className="space-y-2">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-gov-primary" />
                  <p className="font-semibold text-black">
                    Honhaar &amp; E-Bike Official Portal Walkthrough
                  </p>
                  <p className="text-xs text-gray-600">
                    Read our written step-by-step guides with document checklists
                    and official portal buttons.
                  </p>
                  <Button asChild size="sm" variant="outline">
                    <Link href="/honhaar-scholarship-2026">
                      Open Step-by-Step Guide
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gov-primary text-white">
            <CardHeader>
              <div className="flex items-center gap-2 text-gov-gold font-semibold text-sm">
                <Bell className="h-5 w-5" />
                Free Scheme Alerts
              </div>
              <CardTitle className="text-white">
                Subscribe for Merit List &amp; Distribution Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-white/90">
                Enter your email to receive verified updates whenever Honhaar
                Scholarship or E-Bike Phase 3 dates are announced.
              </p>
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2">
                <Input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="bg-white text-black"
                />
                <Button type="submit" variant="gold" className="shrink-0">
                  Subscribe
                </Button>
              </form>
              <p className="text-xs text-white/75">
                Zero spam. Only official Punjab &amp; Pakistan scheme updates.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
