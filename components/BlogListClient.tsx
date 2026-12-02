"use client";

import React, { useState } from "react";
import Link from "next/link";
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
                  ? "bg-gov-primary text-white"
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

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <Card key={post.slug} className="flex flex-col justify-between hover:shadow-md transition-shadow">
            <CardHeader className="space-y-2 pb-2">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline">{post.category}</Badge>
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
              </div>
              <CardTitle className="text-lg leading-snug">{post.title}</CardTitle>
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
              <Button asChild className="w-full">
                <Link href={`/blog/${post.slug}`}>
                  Read Full Article <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
