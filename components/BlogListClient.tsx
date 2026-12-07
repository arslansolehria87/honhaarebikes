"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, ChevronRight, Clock, Search } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog-posts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AdSlot } from "@/components/AdSlot";

const CATEGORIES = [
  "All",
  "Education",
  "Transport",
  "Housing",
  "Agriculture & Welfare",
] as const;

export function BlogListClient() {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = BLOG_POSTS.filter((post) => {
    const matchCat = category === "All" || post.category === category;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-gray-500"
      >
        <Link href="/" className="hover:text-gov-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-gov-primary">Blog &amp; News Updates</span>
      </nav>

      <header className="space-y-3">
        <h1 className="font-heading text-[28px] md:text-[36px] font-bold text-black">
          Sarkari Schemes Blog &amp; Latest News Guides
        </h1>
        <p className="text-base text-gov-text max-w-3xl">
          Original step-by-step guides in English and Urdu covering Honhaar
          Scholarship, E-Bike Phase 3, PM Laptop, Apni Chhat Apna Ghar, Rashan
          Card, Kisan Tractor, Himmat Card, and Dhee Rani Programme.
        </p>
      </header>

      <AdSlot slotType="header" />

      {/* Filters & Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                category === cat
                  ? "bg-gov-primary text-white shadow-sm"
                  : "border border-gov-border bg-gov-surface text-gov-text hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blog articles..."
            className="pl-9"
          />
        </div>
      </div>

      {/* Animated Floating Blog Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post, idx) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.3) }}
            whileHover={{ y: -8 }}
            className="h-full"
          >
            <Link href={`/blog/${post.slug}`} className="group block h-full">
              <Card className="flex h-full flex-col justify-between overflow-hidden border border-gov-border/80 bg-white shadow-sm transition-all duration-300 group-hover:border-gov-primary/40 group-hover:shadow-xl">
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b-2 border-gov-primary/20 bg-gov-primary/10">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
                  <div className="absolute left-3 top-3 flex items-center gap-1.5">
                    <Badge className="bg-white/95 text-gov-primary shadow-sm backdrop-blur-sm">
                      {post.category}
                    </Badge>
                  </div>
                  <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                    <Clock className="h-3 w-3 text-gov-gold" />
                    {post.readingTime}
                  </div>
                  <div className="absolute inset-x-3 bottom-2.5">
                    <p className="line-clamp-1 text-xs font-bold tracking-tight text-white drop-shadow-sm">
                      {post.title}
                    </p>
                  </div>
                </div>

                <CardHeader className="space-y-2 pb-2">
                  <CardTitle className="text-lg leading-snug text-black transition-colors group-hover:text-gov-primary">
                    {post.title}
                  </CardTitle>
                  <p dir="rtl" className="font-urdu text-sm text-gov-primary leading-loose">
                    {post.urduTitle}
                  </p>
                </CardHeader>

                <CardContent className="flex-1 space-y-3">
                  <p className="text-sm text-gov-text line-clamp-3">{post.excerpt}</p>
                  <p className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </p>
                </CardContent>

                <CardFooter>
                  <Button className="w-full group-hover:bg-gov-secondary transition-colors">
                    Read Full Article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
