"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Clock,
  User,
  Calendar,
  ExternalLink,
  Share2,
  Copy,
  MessageCircle,
  Facebook,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { GuideArticle } from "@/data/guides";
import { SCHEMES, SITE_CONFIG } from "@/data/schemes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { AdSlot } from "@/components/AdSlot";
import { useToast } from "@/components/ui/use-toast";

export function ArticleTemplate({ guide }: { guide: GuideArticle }) {
  const { toast } = useToast();
  const pageUrl = `${SITE_CONFIG.url}${guide.slug}`;
  const related = SCHEMES.filter((s) => s.slug !== guide.slug).slice(0, 3);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      toast({
        title: "Link Copied",
        description: "Article link copied to your clipboard.",
      });
    } catch {
      toast({
        title: "Copy Link",
        description: pageUrl,
      });
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    author: {
      "@type": "Organization",
      name: guide.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.domain,
    },
    datePublished: "2026-12-02",
    mainEntityOfPage: pageUrl,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-gray-500"
      >
        <Link href="/" className="hover:text-gov-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/all-schemes" className="hover:text-gov-primary">
          All Schemes
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-gov-primary truncate max-w-xs sm:max-w-md">
          {guide.title}
        </span>
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: SITE_CONFIG.url,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: guide.title,
                  item: `${pageUrl}/`,
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: guide.metaTitle || guide.title,
              description: guide.metaDescription,
              datePublished: guide.date,
              dateModified: guide.date,
              author: {
                "@type": "Organization",
                name: guide.author || SITE_CONFIG.name,
              },
              publisher: {
                "@type": "Organization",
                name: SITE_CONFIG.name,
                url: SITE_CONFIG.url,
              },
              mainEntityOfPage: `${pageUrl}/`,
            },
            ...(guide.faqs.length > 0
              ? [
                  {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: guide.faqs.map((faq) => ({
                      "@type": "Question",
                      name: faq.question,
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: faq.answer,
                      },
                    })),
                  },
                ]
              : []),
          ]),
        }}
      />

      <AdSlot slotType="header" className="mt-2 mb-6" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Article Column */}
        <article className="lg:col-span-8 space-y-6">
          <header className="space-y-3 border-b border-gov-border pb-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-green-50 border border-green-200 px-3 py-1 text-xs font-semibold text-green-800">
              <span>✓ Last Verified: Dec 2026 · Source: Official Government Portal</span>
            </div>
            <h1 className="font-heading text-[28px] md:text-[36px] font-bold leading-tight text-black">
              {guide.title}
            </h1>
            <p
              dir="rtl"
              className="font-urdu text-lg md:text-xl text-gov-primary leading-loose"
            >
              {guide.urduTitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 pt-1">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4 text-gov-primary" />
                {guide.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-gov-primary" />
                {guide.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gov-primary" />
                {guide.readingTime}
              </span>
            </div>
            {guide.image && (
              <div className="group relative mt-4 aspect-[16/9] sm:aspect-[16/8] w-full overflow-hidden rounded-2xl border border-gov-border/80 bg-gov-primary/10 shadow-md">
                <Image
                  src={guide.image}
                  alt={guide.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gov-primary/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-gov-gold" />
                    2026 Verified Guide
                  </span>
                </div>
                <div className="absolute right-3.5 top-3.5 hidden sm:flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  <Clock className="h-3 w-3 text-gov-gold" />
                  {guide.readingTime}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="line-clamp-1 font-heading text-sm sm:text-base font-bold text-white drop-shadow-sm">
                    {guide.title}
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-gray-200/90">
                    {guide.officialPortalLabel} · {SITE_CONFIG.domain}
                  </p>
                </div>
              </div>
            )}
          </header>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Quick Answer · Independent Editorial Summary
            </div>
            <p className="text-sm text-gray-800 leading-relaxed">
              {guide.metaDescription}
            </p>
            <p className="text-xs text-gray-600">
              Source: Official Government Portal ({guide.officialPortalUrl}) · Last Updated: {guide.date}
            </p>
          </div>

          {/* Table of Contents (Shadcn Accordion) */}
          <Card className="bg-gov-surface/60">
            <CardContent className="p-4">
              <Accordion type="single" collapsible defaultValue="toc">
                <AccordionItem value="toc" className="border-none">
                  <AccordionTrigger className="py-1 text-base font-bold text-gov-primary">
                    <span className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Table of Contents (Quick Jump)
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-0">
                    <ul className="space-y-1.5 text-sm">
                      {guide.sections.map((sec, idx) => (
                        <li key={sec.id}>
                          <a
                            href={`#${sec.id}`}
                            className="text-gov-primary hover:underline font-medium"
                          >
                            {idx + 1}. {sec.heading}
                          </a>
                        </li>
                      ))}
                      <li>
                        <a
                          href="#faqs"
                          className="text-gov-primary hover:underline font-medium"
                        >
                          {guide.sections.length + 1}. Frequently Asked Questions
                        </a>
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Quick Overview Table */}
          <div className="overflow-hidden rounded-lg border border-gov-border">
            <div className="bg-gov-primary px-4 py-2.5 text-sm font-bold text-white">
              Quick Overview
            </div>
            <table className="w-full text-left text-sm sm:text-base">
              <tbody>
                {guide.overview.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={idx % 2 === 0 ? "bg-white" : "bg-gov-surface/50"}
                  >
                    <th className="w-2/5 border-b border-gov-border px-4 py-2.5 font-semibold text-black">
                      {row.label}
                    </th>
                    <td className="border-b border-gov-border px-4 py-2.5 text-gov-text">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Prominent Official Portal CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-lg border border-gov-primary/25 bg-green-50 p-5">
            <div>
              <p className="font-heading text-base font-bold text-gov-primary">
                Ready to Apply or Verify?
              </p>
              <p className="text-sm text-gov-text">
                Never share your CNIC or password on third-party sites. Use the
                official portal directly.
              </p>
            </div>
            <Button asChild className="shrink-0">
              <a
                href={guide.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {guide.officialPortalLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Article Sections */}
          {guide.sections.map((section, index) => (
            <React.Fragment key={section.id}>
              <section id={section.id} className="space-y-3 pt-2 scroll-mt-28">
                <h2 className="font-heading text-[24px] md:text-[28px] font-bold text-black">
                  {section.heading}
                </h2>
                {section.urduNote && (
                  <p
                    dir="rtl"
                    className="font-urdu text-base md:text-lg text-gov-primary leading-loose"
                  >
                    {section.urduNote}
                  </p>
                )}
                {section.paragraphs?.map((p, pIdx) => (
                  <p key={pIdx} className="text-base md:text-[17px] leading-[1.7] text-gov-text">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-2 pl-6 text-base text-gov-text">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="overflow-x-auto rounded-lg border border-gov-border mt-3">
                    <table className="w-full text-left text-sm sm:text-base">
                      <thead className="bg-gov-primary text-white">
                        <tr>
                          {section.table.headers.map((h) => (
                            <th key={h} className="px-4 py-2.5 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={
                              rIdx % 2 === 0 ? "bg-white" : "bg-gov-surface/60"
                            }
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="border-t border-gov-border px-4 py-2.5"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
              {index === 1 && <AdSlot slotType="in-article" />}
            </React.Fragment>
          ))}

          {/* FAQs Accordion */}
          <section id="faqs" className="pt-4 scroll-mt-28">
            <h2 className="font-heading text-[24px] md:text-[28px] font-bold text-black mb-3">
              Frequently Asked Questions (FAQs)
            </h2>
            <Accordion
              type="single"
              collapsible
              className="rounded-lg border border-gov-border px-4"
            >
              {guide.faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Share Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gov-border bg-gov-surface/50 p-4">
            <span className="flex items-center gap-2 font-heading text-sm font-bold text-black">
              <Share2 className="h-4 w-4 text-gov-primary" />
              Share This Guide With Students:
            </span>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm" variant="default">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `${guide.title} - ${pageUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
              <Button asChild size="sm" variant="outline">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    pageUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="h-4 w-4" />
                  Facebook
                </a>
              </Button>
              <Button size="sm" variant="outline" onClick={handleCopyLink}>
                <Copy className="h-4 w-4" />
                Copy Link
              </Button>
            </div>
          </div>

          {/* Author Box */}
          <Card className="border-gov-primary/20 bg-gov-surface/40">
            <CardContent className="flex flex-col sm:flex-row items-start gap-4 p-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gov-primary text-white font-heading text-xl font-bold">
                SS
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-black">
                  Written by Sargodha Student Team
                </h3>
                <p className="text-sm text-gov-text mt-1">
                  Compiled by 6th-semester Mobile Application Development &amp;
                  E-Commerce students at the University of Sargodha to help
                  Pakistani students access accurate, scam-free updates on
                  government scholarships and youth schemes.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Related Articles (3 Cards) */}
          <section className="pt-4">
            <h2 className="font-heading text-2xl font-bold text-black mb-4">
              Related Sarkari Schemes
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <Card key={item.id} className="flex flex-col justify-between">
                  <CardHeader className="p-4 pb-2">
                    <Badge variant={item.statusVariant} className="w-fit mb-2">
                      {item.status}
                    </Badge>
                    <CardTitle className="text-base">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <p className="text-xs text-gray-600 line-clamp-2 mb-3">
                      {item.shortDescription}
                    </p>
                    <Link
                      href={item.slug}
                      className="inline-flex items-center gap-1 text-sm font-bold text-gov-primary hover:underline"
                    >
                      Read More <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </article>

        {/* Sidebar Column */}
        <aside className="lg:col-span-4 space-y-6">
          <AdSlot slotType="sidebar" className="mt-0" />

          <Card>
            <CardHeader className="bg-gov-primary text-white rounded-t-lg p-4">
              <CardTitle className="text-base text-white">
                Popular Scheme Updates
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              {SCHEMES.slice(0, 5).map((s) => (
                <Link
                  key={s.id}
                  href={s.slug}
                  className="flex items-center justify-between border-b border-gov-border pb-2.5 last:border-none last:pb-0 text-sm hover:text-gov-primary"
                >
                  <span className="font-medium">{s.title}</span>
                  <Badge variant={s.statusVariant}>{s.status}</Badge>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card className="border-gov-gold/60 bg-amber-50/40">
            <CardContent className="p-4 space-y-2">
              <h3 className="font-heading text-base font-bold text-black">
                Join WhatsApp Alerts
              </h3>
              <p className="text-xs text-gov-text">
                Get instant notifications for Honhaar Scholarship merit lists and
                E-Bike Phase 3 delivery dates.
              </p>
              <Button asChild size="sm" className="w-full">
                <a
                  href={SITE_CONFIG.whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Join Channel Free
                </a>
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
