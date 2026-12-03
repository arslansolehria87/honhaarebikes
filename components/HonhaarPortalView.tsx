"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  HelpCircle,
  Mail,
  Phone,
  Search,
  User,
  BookOpen,
  Building2,
  Home as HomeIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AdSlot } from "@/components/AdSlot";
import { HonhaarMeritCalculator } from "@/components/HonhaarMeritCalculator";
import { AffidavitGenerator } from "@/components/AffidavitGenerator";
import {
  HONHAAR_33_FAQS,
  HONHAAR_COLLEGES,
  HONHAAR_DISCIPLINES,
  HONHAAR_MEDICAL_COLLEGES,
  HONHAAR_UNIVERSITIES,
} from "@/data/honhaar-data";

type PortalTab = "home" | "discipline" | "institutes" | "faqs" | "how-to-apply";
type InstituteTab = "universities" | "colleges" | "medical";

export function HonhaarPortalView() {
  const [activeTab, setActiveTab] = useState<PortalTab>("home");
  const [instituteTab, setInstituteTab] = useState<InstituteTab>("universities");
  const [faqSearch, setFaqSearch] = useState("");
  const [disciplineSearch, setDisciplineSearch] = useState("");
  const [instituteSearch, setInstituteSearch] = useState("");

  const filteredFaqs = HONHAAR_33_FAQS.filter((f) => {
    const q = faqSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
    );
  });

  const filteredDisciplines = HONHAAR_DISCIPLINES.filter((d) =>
    d.toLowerCase().includes(disciplineSearch.trim().toLowerCase())
  );

  const currentInstituteGroups =
    instituteTab === "universities"
      ? HONHAAR_UNIVERSITIES
      : instituteTab === "colleges"
      ? HONHAAR_COLLEGES
      : HONHAAR_MEDICAL_COLLEGES;

  const filteredInstituteGroups = currentInstituteGroups
    .map((group) => {
      const q = instituteSearch.trim().toLowerCase();
      if (!q) return group;
      const cityMatch = group.city.toLowerCase().includes(q);
      const matchingInstitutes = group.institutes.filter((inst) =>
        inst.toLowerCase().includes(q)
      );
      if (cityMatch) return group;
      return { ...group, institutes: matchingInstitutes };
    })
    .filter((group) => group.institutes.length > 0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HONHAAR_33_FAQS.slice(0, 10).map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div className="bg-[#faf8f3] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumb + E-E-A-T Trust Strip */}
      <div className="mx-auto max-w-7xl px-4 pt-4 flex flex-wrap items-center justify-between gap-2">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-sm text-gray-500"
        >
          <Link href="/" className="hover:text-gov-primary">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-gov-primary">
            CM Punjab Honhaar Scholarship
          </span>
        </nav>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 border border-green-200 px-3 py-1 text-xs font-semibold text-green-800">
          <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
          Last Verified: Dec 2026 · Source: honhaarscholarship.punjabhec.gov.pk
        </span>
      </div>

      {/* PORTAL SUB-NAVIGATION BAR (Fully Clickable) */}
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gov-border bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-7 w-7 text-gov-primary" />
            <div>
              <p className="font-heading text-sm font-bold text-gov-primary">
                SCHOLARSHIP PROGRAM
              </p>
              <p className="text-[11px] text-gray-500">
                ہونہار سکالرشپ — Undergraduate Program
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "home", label: "Home" },
                { id: "discipline", label: "Discipline (70)" },
                { id: "institutes", label: "Institutes" },
                { id: "faqs", label: "FAQs (33)" },
                { id: "how-to-apply", label: "How to Apply & Help Desk" },
              ] as { id: PortalTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-gov-primary text-white"
                    : "text-gov-text hover:bg-gov-surface"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <Button asChild size="sm" variant="gold" className="rounded-full ml-1">
              <a
                href="https://honhaarscholarship.punjabhec.gov.pk/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Portal
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* HERO BANNER */}
      <section className="mx-auto max-w-7xl px-4 pt-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#01411C] via-[#0A5C2E] to-[#1e7a46] p-6 sm:p-10 text-white shadow-md">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="font-heading text-[28px] sm:text-[36px] font-bold leading-tight text-white">
                CM PUNJAB HONHAAR SCHOLARSHIP
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-gov-gold">
                Undergraduate Scholarship Program
              </p>
              <p className="text-sm sm:text-base text-white/90 max-w-xl">
                100% tuition fee coverage. Scholarships will be awarded purely on
                merit basis across 70 selected disciplines.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  type="button"
                  variant="gold"
                  onClick={() => {
                    setActiveTab("home");
                    document
                      .getElementById("honhaar-eligibility")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Eligibility Criteria
                </Button>
                <Button asChild className="bg-white text-gov-primary hover:bg-gray-100">
                  <a
                    href="https://honhaarscholarship.punjabhec.gov.pk/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Apply Now
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/20 bg-white/10">
                <Image
                  src="/images/honhaar-scholarship.jpg"
                  alt="CM Punjab Honhaar Scholarship 2026 Undergraduate Program"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4">
        <AdSlot slotType="header" />
      </div>

      {/* TAB 1: HOME / OVERVIEW */}
      {activeTab === "home" && (
        <div className="mx-auto max-w-7xl px-4 pb-12 space-y-10">
          {/* Status + 4 Highlight Cards */}
          <div className="text-center space-y-6">
            <div className="inline-block">
              <h2 className="font-heading text-2xl font-bold text-gov-primary">
                Phase-IV / Fall 2026 Guide &amp; Portal Status
              </h2>
              <div className="mx-auto mt-1 h-1 w-24 rounded-full bg-gov-gold" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "100%", sub: "Tuition Fee Coverage" },
                { title: "No Limit", sub: "Age or gender" },
                { title: "Merit Based", sub: "Purely Merit Based Selection" },
                {
                  title: "Disciplines",
                  sub: "70 Selected Disciplines",
                  action: () => setActiveTab("discipline"),
                },
              ].map((stat) => (
                <Card
                  key={stat.title}
                  onClick={stat.action}
                  className={`border-t-2 border-t-gov-gold bg-white shadow-sm ${
                    stat.action ? "cursor-pointer hover:shadow-md transition-shadow" : ""
                  }`}
                >
                  <CardContent className="p-6 text-center space-y-1">
                    <p className="font-heading text-2xl font-bold text-gov-primary">
                      {stat.title}
                    </p>
                    <p className="text-sm text-gray-600">{stat.sub}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Interactive Merit & Eligibility Calculator */}
          <HonhaarMeritCalculator />

          {/* 1-Click E-Stamp Income Affidavit Draft Generator */}
          <AffidavitGenerator />

          {/* ELIGIBILITY CRITERIA (2 Columns Matching Official Portal) */}
          <section id="honhaar-eligibility" className="scroll-mt-28 space-y-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-gov-primary">
                Eligibility Criteria
              </h2>
              <div className="mt-1 h-1 w-16 rounded-full bg-gov-gold" />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Box */}
              <Card className="lg:col-span-6">
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-heading text-lg font-bold text-gov-primary underline underline-offset-4">
                      1st Semester / 1 Year Students (Fall 2026)
                    </h3>
                    <ul className="space-y-2.5 text-sm text-gov-text">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        No Age Limit
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        Have domicile of Punjab province
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        No Gender specific
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        Monthly Family income of the applicant must be less than
                        Rs. 350,000/- for Public Sector HEIs and Rs. 500,000 for
                        Federal / Private Sector HEIs (Affidavit on E-Stamp
                        Required).
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        <span>
                          The applicant must be enrolled in the 1st semester/year
                          of{" "}
                          <button
                            type="button"
                            onClick={() => setActiveTab("discipline")}
                            className="font-semibold text-gov-primary underline"
                          >
                            Selected Disciplines
                          </button>{" "}
                          in the{" "}
                          <button
                            type="button"
                            onClick={() => setActiveTab("institutes")}
                            className="font-semibold text-gov-primary underline"
                          >
                            Selected Universities / Colleges
                          </button>{" "}
                          in 2026. Students already enrolled in 1st year of MBBS
                          and BDS in 2026 are also eligible.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3 border-t border-gov-border pt-5">
                    <h3 className="font-heading text-lg font-bold text-gov-primary underline underline-offset-4">
                      2nd Semester / Year Onward
                    </h3>
                    <ul className="space-y-2.5 text-sm text-gov-text">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        No Age Limit
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        Have domicile of Punjab province
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        No Gender specific
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        Monthly Family income of the applicant must be less than
                        Rs. 350,000/- for Public Sector HEIs (Affidavit on
                        E-Stamp Required).
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
                        <span>
                          The Applicant must be enrolled in 2nd semester / year
                          onward in{" "}
                          <button
                            type="button"
                            onClick={() => setActiveTab("discipline")}
                            className="font-semibold text-gov-primary underline"
                          >
                            selected Disciplines
                          </button>{" "}
                          in the{" "}
                          <button
                            type="button"
                            onClick={() => setActiveTab("institutes")}
                            className="font-semibold text-gov-primary underline"
                          >
                            selected Public Sector Universities, Medical &amp;
                            Dental Colleges and HED Colleges
                          </button>
                          .
                        </span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Right Box: Minimum Marks Tables */}
              <Card className="lg:col-span-6">
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-heading text-lg font-bold text-gov-primary underline underline-offset-4">
                      1st Semester / 1 Year Students (Fall 2026)
                    </h3>
                    <p className="text-sm font-semibold text-black">
                      Minimum FSc. / Intermediate marks
                    </p>
                    <div className="overflow-x-auto rounded-lg border border-gov-border">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-gov-primary text-white">
                          <tr>
                            <th className="px-3.5 py-2.5">Institution</th>
                            <th className="px-3.5 py-2.5">Sciences</th>
                            <th className="px-3.5 py-2.5">Arts</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gov-border">
                          <tr>
                            <td className="px-3.5 py-2.5">
                              Public Sector Universities / Colleges
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 70%
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 65%
                            </td>
                          </tr>
                          <tr className="bg-gov-surface/50">
                            <td className="px-3.5 py-2.5">
                              MBBS / BDS (Public Sector Medical and Dental
                              Colleges)
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 80%
                            </td>
                            <td className="px-3.5 py-2.5">—</td>
                          </tr>
                          <tr>
                            <td className="px-3.5 py-2.5">
                              Federal and Private Universities
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 70%
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 65%
                            </td>
                          </tr>
                          <tr className="bg-gov-surface/50">
                            <td className="px-3.5 py-2.5">HED Colleges</td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 65%
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 60%
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Merit Weightage Bar */}
                    <div className="flex overflow-hidden rounded-full text-xs font-bold text-white">
                      <div className="w-[30%] bg-gov-gold py-2 text-center text-black">
                        Matric 30%
                      </div>
                      <div className="w-[70%] bg-gov-primary py-2 text-center">
                        Intermediate 70%
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-gov-border pt-4">
                    <h3 className="font-heading text-lg font-bold text-gov-primary underline underline-offset-4">
                      2nd Semester / Year Onward
                    </h3>
                    <p className="text-sm font-semibold text-black">
                      Minimum GPA / CGPA / annual exam percentage
                    </p>
                    <div className="overflow-x-auto rounded-lg border border-gov-border">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-gov-primary text-white">
                          <tr>
                            <th className="px-3.5 py-2.5">Institution</th>
                            <th className="px-3.5 py-2.5">Sciences</th>
                            <th className="px-3.5 py-2.5">Arts</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gov-border">
                          <tr>
                            <td className="px-3.5 py-2.5">
                              Public Sector Universities / Colleges
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 70%
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 65%
                            </td>
                          </tr>
                          <tr className="bg-gov-surface/50">
                            <td className="px-3.5 py-2.5">
                              MBBS / BDS (Public Sector Medical and Dental
                              Colleges)
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold">
                              ≥ 60%
                            </td>
                            <td className="px-3.5 py-2.5">—</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* DETAILS REQUIRED (01, 02, 03) */}
          <section className="space-y-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-gov-primary">
                Details Required
              </h2>
              <div className="mt-1 h-1 w-16 rounded-full bg-gov-gold" />
              <p className="mt-2 text-sm text-gray-600">
                The information you&apos;ll need to complete your scholarship
                application.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  num: "01",
                  title: "Personal Details",
                  sub: "Student Personal Details (CNIC, Domicile, Contact)",
                  Icon: User,
                },
                {
                  num: "02",
                  title: "Educational Details",
                  sub: "Student Educational Details (Matric, FSc, University)",
                  Icon: GraduationCap,
                },
                {
                  num: "03",
                  title: "Socio-Economic Details",
                  sub: "Student Socio-Economic Details (Income Affidavit)",
                  Icon: HomeIcon,
                },
              ].map((card) => {
                const IconComp = card.Icon;
                return (
                  <Card key={card.num} className="relative bg-white">
                    <CardContent className="p-6 space-y-3">
                      <span className="absolute right-4 top-4 rounded bg-[#faf3e0] px-2 py-0.5 text-xs font-bold text-gov-gold">
                        {card.num}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-gov-primary">
                        <IconComp className="h-5 w-5" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-black">
                        {card.title}
                      </h3>
                      <p className="text-sm text-gray-600">{card.sub}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          <AdSlot slotType="in-article" />

          {/* SELECTED DISCIPLINES PREVIEW */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="font-heading text-2xl font-bold text-gov-primary">
                  Selected Disciplines
                </h2>
                <div className="mt-1 h-1 w-16 rounded-full bg-gov-gold" />
                <p className="mt-2 text-sm text-gray-600">
                  Discover the 70 disciplines available under the scholarship
                  program.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActiveTab("discipline")}
              >
                View All 70 Disciplines
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {HONHAAR_DISCIPLINES.slice(0, 10).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setActiveTab("discipline")}
                  className="flex items-center gap-2 rounded-lg border border-gov-border bg-white p-3 text-left text-xs font-semibold text-gov-primary hover:border-gov-primary hover:bg-green-50/40 transition-colors"
                >
                  <BookOpen className="h-4 w-4 shrink-0 text-gov-secondary" />
                  <span>{d}</span>
                </button>
              ))}
            </div>
          </section>

          {/* SCHOLARSHIP SUPPORT BANNER */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#01411C] to-[#0A5C2E] p-6 text-white shadow-md">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <HelpCircle className="h-6 w-6 text-gov-gold" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-gov-gold">
                  SCHOLARSHIP SUPPORT
                </p>
                <h3 className="font-heading text-xl font-bold text-white">
                  Need help with your scholarship?
                </h3>
                <p className="text-sm text-white/85">
                  Our help desk guide has official PHEC contacts and application
                  steps.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="gold"
              onClick={() => setActiveTab("how-to-apply")}
            >
              Visit the help desk
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {/* PREVIEW FAQS */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-4 bg-green-50/60 border-gov-primary/15">
              <CardContent className="p-6 flex flex-col justify-between h-full space-y-4">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-gov-primary">
                    Frequently Asked Questions
                  </h2>
                  <p className="mt-2 text-sm text-gov-text">
                    A few answers to help you get started.
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={() => setActiveTab("faqs")}
                  className="w-fit"
                >
                  View all 33 FAQs
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <div className="lg:col-span-8">
              <Accordion
                type="single"
                collapsible
                defaultValue="01"
                className="space-y-3"
              >
                {HONHAAR_33_FAQS.slice(0, 4).map((item) => (
                  <AccordionItem
                    key={item.id}
                    value={item.id}
                    className="rounded-xl border border-gov-border bg-white px-5"
                  >
                    <AccordionTrigger>
                      <span className="flex items-center gap-3 text-left">
                        <span className="text-xs font-bold text-gray-400">
                          {item.id}
                        </span>
                        <span className="text-gov-primary">{item.question}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ALL 70 DISCIPLINES (PDF 3) */}
      {activeTab === "discipline" && (
        <section className="mx-auto max-w-7xl px-4 pb-12 space-y-6">
          <div className="text-center space-y-3">
            <h2 className="font-heading text-3xl font-bold text-gov-primary">
              Disciplines ({filteredDisciplines.length})
            </h2>
            <div className="relative mx-auto max-w-md">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                value={disciplineSearch}
                onChange={(e) => setDisciplineSearch(e.target.value)}
                placeholder="Search any discipline (e.g. Computer Science, MBBS)..."
                className="pl-10 bg-white"
              />
            </div>
          </div>

          <Card className="bg-white">
            <CardContent className="p-6 sm:p-8">
              <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3 text-sm text-gov-text">
                {filteredDisciplines.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gov-primary" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      )}

      {/* TAB 3: INSTITUTES (UNIVERSITIES / COLLEGES / MEDICAL & DENTAL) (PDF 2) */}
      {activeTab === "institutes" && (
        <section className="mx-auto max-w-7xl px-4 pb-12 space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="inline-flex flex-wrap rounded-lg border border-gov-border bg-gray-100 p-1">
              {(
                [
                  { id: "universities", label: "Universities" },
                  { id: "colleges", label: "Colleges" },
                  { id: "medical", label: "Medical and Dental Colleges" },
                ] as { id: InstituteTab; label: string }[]
              ).map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setInstituteTab(sub.id)}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                    instituteTab === sub.id
                      ? "bg-gov-primary text-white"
                      : "text-gov-text hover:bg-white"
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>

            <h2 className="font-heading text-3xl font-bold text-black">
              {instituteTab === "universities"
                ? "Universities"
                : instituteTab === "colleges"
                ? "HED Colleges"
                : "Medical and Dental Colleges"}
            </h2>

            <div className="relative w-full max-w-md">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                value={instituteSearch}
                onChange={(e) => setInstituteSearch(e.target.value)}
                placeholder="Search by city or university (e.g. Sargodha, Lahore)..."
                className="pl-10 bg-white"
              />
            </div>
          </div>

          <Card className="bg-white">
            <CardContent className="p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {filteredInstituteGroups.map((group) => (
                  <div key={group.city} className="space-y-2">
                    <h3 className="flex items-center gap-1.5 font-heading text-base font-bold text-gov-primary underline underline-offset-4">
                      <Building2 className="h-4 w-4" />
                      {group.city}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-gov-text pl-1">
                      {group.institutes.map((inst) => (
                        <li key={inst} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
                          <span>{inst}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* TAB 4: SEARCHABLE 33 FAQS (PDF 1) */}
      {activeTab === "faqs" && (
        <section className="mx-auto max-w-4xl px-4 pb-12 space-y-6">
          <div className="text-center space-y-3">
            <h2 className="font-heading text-3xl font-bold text-gov-primary">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-gray-600">
              Find answers about eligibility, applications, and the Honhaar
              Scholarship.
            </p>
            <div className="relative mx-auto max-w-lg">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder="Search your question..."
                className="pl-10 bg-white h-12"
              />
            </div>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="01"
            className="space-y-3"
          >
            {filteredFaqs.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-xl border border-gov-border bg-white px-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-gov-primary/40 hover:shadow-md"
              >
                <AccordionTrigger>
                  <span className="flex items-center gap-3 text-left">
                    <span className="text-xs font-bold text-gray-400">
                      {item.id}
                    </span>
                    <span className="text-gov-primary">{item.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      )}

      {/* TAB 5: HOW TO APPLY & HELP DESK */}
      {activeTab === "how-to-apply" && (
        <section className="mx-auto max-w-4xl px-4 pb-12 space-y-6">
          <Card className="bg-white">
            <CardContent className="p-6 sm:p-8 space-y-6">
              <h2 className="font-heading text-2xl font-bold text-gov-primary">
                How to Apply Step-by-Step (Official PHEC Portal)
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {[
                  {
                    step: "Step 1",
                    text: (
                      <>
                        Visit the official PHEC portal:{" "}
                        <strong>honhaarscholarship.punjabhec.gov.pk</strong>.
                      </>
                    ),
                  },
                  {
                    step: "Step 2",
                    text: "Click Register and create your account using your CNIC/B-Form, email, and active mobile number.",
                  },
                  {
                    step: "Step 3",
                    text: (
                      <>
                        Complete <strong>01 Personal Details</strong>,{" "}
                        <strong>02 Educational Details</strong>, and{" "}
                        <strong>03 Socio-Economic Details</strong>.
                      </>
                    ),
                  },
                  {
                    step: "Step 4",
                    text: "Upload clear scans of CNIC, Punjab Domicile, Matric/FSc Result Cards, University Admission Letter, and E-Stamp Income Affidavit.",
                  },
                  {
                    step: "Step 5",
                    text: "Submit online (100% free — no application fee) and track scrutiny status on your dashboard.",
                  },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="flex items-start gap-3 rounded-xl border border-gov-border bg-gov-surface/40 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gov-primary/40 hover:bg-white hover:shadow-md"
                  >
                    <span className="shrink-0 rounded-md bg-gov-primary px-2.5 py-1 text-xs font-bold text-white">
                      {s.step}
                    </span>
                    <p className="text-sm sm:text-base text-gov-text">{s.text}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-gov-primary/20 bg-green-50/70 p-5 space-y-3">
                <h3 className="font-heading text-lg font-bold text-gov-primary">
                  Official PHEC Honhaar Help Desk
                </h3>
                <div className="flex flex-col sm:flex-row gap-4 text-sm text-gov-text">
                  <span className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gov-primary" />
                    honhaar@punjabhec.gov.pk
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gov-primary" />
                    042-99231903, 042-99231904
                  </span>
                </div>
                <Button asChild size="sm">
                  <a
                    href="https://honhaarscholarship.punjabhec.gov.pk/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Official Honhaar Portal
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}
