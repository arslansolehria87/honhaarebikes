"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  ShieldCheck,
  Zap,
  Gauge,
  BatteryCharging,
  Cpu,
  Lightbulb,
  Wrench,
  Cog,
  AlertTriangle,
  Mail,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
  Bike,
  Factory,
  Monitor,
  Clock,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AdSlot } from "@/components/AdSlot";
import { EBikeCalculator } from "@/components/EBikeCalculator";
import { RejectionShield } from "@/components/RejectionShield";

const QUICK_ELIGIBILITY = [
  "Students of both public and private educational institutions are eligible.",
  "Student must have a valid driving license / learner's permit / juvenile driving permit.",
  "Mobile Number mentioned on Application must be in the name of guarantor.",
  "Minimum student age: 16 years, at the time of application submission.",
  "Parent / Legal Guardian can be guarantor with valid proof of income.",
  "Guarantor must have valid CNIC.",
];

const APPLY_STEPS = [
  {
    step: "Step 1",
    title: "Submit Application",
    desc: "Apply online through the official web portal: https://bikes.punjab.gov.pk",
  },
  {
    step: "Step 2",
    title: "Documentation",
    desc: "Complete documentation and proceed accordingly.",
  },
  {
    step: "Step 3",
    title: "Verification",
    desc: "Applicant details and eligibility are verified.",
  },
  {
    step: "Step 4",
    title: "Approval & Financing",
    desc: "Complete the required approval and financing formalities.",
  },
  {
    step: "Step 5",
    title: "Bike Delivery",
    desc: "Receive your bike and get ready to ride.",
  },
];

const BILINGUAL_ELIGIBILITY = [
  {
    enTitle: "Bonafide Student",
    enDesc:
      "The applicant must be a bonafide student enrolled in an educational institution duly registered/recognized by the relevant department, board, authority, or regulatory body of the Government of Punjab.",
    urTitle: "مستند طالب علم:",
    urDesc:
      "درخواست گزار کسی ایسے تعلیمی ادارے میں باقاعدہ طالب علم ہو جو حکومت پنجاب کے متعلقہ محکمہ، بورڈ، اتھارٹی یا ریگولیٹری ادارے سے رجسٹرڈ یا تسلیم شدہ ہو۔",
  },
  {
    enTitle: "Public or Private Institution",
    enDesc:
      "Institutes duly registered with the relevant authorities of the Government of Punjab. The applicant must be enrolled in either a public-sector or private-sector educational institution.",
    urTitle: "سرکاری یا نجی ادارہ:",
    urDesc:
      "(حکومت پنجاب کے متعلقہ حکام کے ساتھ باقاعدہ طور پر رجسٹرڈ ادارے) درخواست گزار کسی سرکاری یا نجی تعلیمی ادارے میں زیر تعلیم ہو۔",
  },
  {
    enTitle: "Proof of Student Status",
    enDesc:
      "The applicant must provide either a valid student card issued by the educational institution or an official letter/certificate from the institution confirming that the applicant is a bonafide student.",
    urTitle: "طالب علم ہونے کا ثبوت:",
    urDesc:
      "درخواست گزار کو اپنے تعلیمی ادارے کی طرف سے جاری کردہ درست اسٹوڈنٹ کارڈ یا ادارے کا ایسا سرکاری خط / سرٹیفکیٹ فراہم کرنا ہوگا جس سے تصدیق ہو کہ درخواست گزار باقاعدہ طالب علم ہے۔",
  },
  {
    enTitle: "Minimum Age",
    enDesc:
      "The applicant must be at least 16 years of age at the time of submission of the application.",
    urTitle: "کم از کم عمر:",
    urDesc:
      "درخواست جمع کرواتے وقت درخواست گزار کی عمر کم از کم 16 سال ہونی چاہیے۔",
  },
  {
    enTitle: "Driving License",
    enDesc:
      "The applicant must possess a valid driving license / learner's driving permit / juvenile driving permit, as applicable under the prevailing laws and regulations.",
    urTitle: "ڈرائیونگ لائسنس:",
    urDesc:
      "درخواست گزار کے پاس موجودہ قوانین و ضوابط کے مطابق درست ڈرائیونگ لائسنس، لرنرز ڈرائیونگ پرمٹ یا جووینائل ڈرائیونگ پرمٹ ہونا ضروری ہے۔",
  },
  {
    enTitle: "Valid Identification",
    enDesc:
      "The applicant must possess a valid CNIC / B-Form / Child Registration Certificate (CRC), as applicable.",
    urTitle: "درست شناختی دستاویز:",
    urDesc:
      "درخواست گزار کے پاس، حسب ضرورت، درست CNIC، بے فارم یا چائلڈ رجسٹریشن سرٹیفکیٹ (CRC) ہونا ضروری ہے۔",
  },
  {
    enTitle: "Latest Paid Fee Slip",
    enDesc:
      "The applicant must provide the latest paid fee slip issued by the educational institution as proof of current enrollment and student status.",
    urTitle: "حالیہ ادا شدہ فیس سلپ:",
    urDesc:
      "درخواست گزار کو تعلیمی ادارے کی طرف سے جاری کردہ حالیہ ادا شدہ فیس سلپ فراہم کرنا ہوگی، جو موجودہ داخلے اور طالب علم کی حیثیت کا ثبوت ہوگی۔",
  },
  {
    enTitle: "Guarantor",
    enDesc:
      "Guarantor can be any one with acceptable income as per Bank's regulations / laws etc.",
    urTitle: "ضامن:",
    urDesc:
      "ضامن کوئی بھی ایسا شخص ہو سکتا ہے جس کی آمدن بینک کے موجودہ قواعد و ضوابط / قوانین وغیرہ کے مطابق قابل قبول ہو۔",
  },
  {
    enTitle: "Verifiable Source of Income",
    enDesc:
      "The guarantor must have a verifiable and regular source of income.",
    urTitle: "آمدنی کا قابل تصدیق ذریعہ:",
    urDesc:
      "ضامن کے پاس آمدنی کا باقاعدہ اور قابل تصدیق ذریعہ ہونا ضروری ہے۔",
  },
  {
    enTitle: "Bank Statement",
    enDesc:
      "The guarantor shall be required to provide a recent bank statement as evidence of financial capacity.",
    urTitle: "بینک اسٹیٹمنٹ:",
    urDesc:
      "ضامن کو اپنی مالی استطاعت کے ثبوت کے طور پر حالیہ بینک اسٹیٹمنٹ فراہم کرنا ہوگی۔",
  },
  {
    enTitle: "Registered Mobile Number",
    enDesc:
      "The mobile SIM/number provided by the guarantor must be registered in the guarantor's own name against his/her CNIC.",
    urTitle: "موبائل نمبر کی رجسٹریشن:",
    urDesc:
      "ضامن کی فراہم کردہ موبائل SIM / نمبر اسی ضامن کے نام پر اور اس کے CNIC کے ساتھ رجسٹرڈ ہونا ضروری ہے۔",
  },
  {
    enTitle: "Minimum Income Requirement",
    enDesc:
      "The guarantor must have a minimum monthly income of PKR 40,000.",
    urTitle: "کم از کم آمدنی کی شرط:",
    urDesc:
      "ضامن کی کم از کم ماہانہ آمدنی 40,000 پاکستانی روپے (PKR 40,000) ہونی چاہیے۔",
  },
];

const TECH_SPECS = [
  { label: "Make & Manufacturing", value: "2026", Icon: Factory },
  { label: "Battery Capacity", value: "72V, 30Ah", Icon: BatteryCharging },
  { label: "Maximum Speed", value: "50–55 km/h", Icon: Gauge },
  { label: "Motor Power", value: "1000 W", Icon: Zap },
  { label: "Battery Type", value: "LiFePO4", Icon: BatteryCharging },
  { label: "Dashboard", value: "Digital Display", Icon: Monitor },
  { label: "Controller", value: "12 Tube", Icon: Cpu },
  { label: "Headlamp", value: "LED", Icon: Lightbulb },
  { label: "Suspension", value: "Hydraulic Shock Absorption", Icon: Wrench },
  { label: "Motor Type", value: "BLDC Rear Wheel Hub Motor", Icon: Cog },
];

const EBIKE_FAQS = [
  {
    q: "What is the price of the e-bike under the scheme?",
    a: "PKR 199,000/-",
  },
  {
    q: "How much capital subsidy is provided by the Government of Punjab (GoPb)?",
    a: "Rs. 90,000/- capital subsidy is provided by the Government of Punjab (GoPb) on each electric scooty.",
  },
  {
    q: "Is a down payment required for the e-bike?",
    a: "No, there is no down payment required under the 3-year interest-free financing plan.",
  },
  {
    q: "What is the financing period for the e-bike?",
    a: "The financing period is 3 years (36 months) with an approximate monthly installment of Rs. 3,028.",
  },
  {
    q: "Who will bear the interest cost of the financing?",
    a: "0% interest rate for the applicants — the entire interest/markup cost is borne by the Government of Punjab.",
  },
  {
    q: "Who will bear the insurance of the e-bike?",
    a: "Insurance cost of the e-bike is borne by the Government of Punjab (GoPb).",
  },
  {
    q: "Who will bear the registration and token-tax costs?",
    a: "Registration and token-tax costs are also covered by the Government of Punjab (GoPb).",
  },
  {
    q: "What if I'm 16 years old and want to get my juvenile license made?",
    a: "Applicants aged 16+ can get a Juvenile Driving Permit / Learner's Permit issued by visiting their nearest Punjab Traffic Police Licensing Center with their B-Form/CRC and parent/guardian consent.",
  },
];

export function EBikePortalView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: EBIKE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="bg-white">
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
            CM Punjab E-Bikes Scheme
          </span>
        </nav>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 border border-green-200 px-3 py-1 text-xs font-semibold text-green-800">
          <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
          Last Verified: Dec 2026 · Source: bikes.punjab.gov.pk
        </span>
      </div>

      {/* HERO BANNER (Matching PDF Page 1) */}
      <section className="mx-auto max-w-7xl px-4 pt-4">
        <div className="relative overflow-hidden rounded-2xl border border-gov-border bg-gradient-to-br from-[#e7f4ea] via-[#d7ecdc] to-[#b9dfc3] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <Badge className="bg-white text-gov-primary border border-gov-primary/20 shadow-xs">
                Phase - 2 / Phase - 3 Update
              </Badge>

              <h1 className="font-heading text-[28px] sm:text-[36px] font-bold leading-tight text-gov-primary">
                CM Punjab&apos;s{" "}
                <span className="italic text-gov-secondary">
                  Green Initiative
                </span>
                <br />
                E-Bikes Scheme for Students
              </h1>

              <p className="text-base sm:text-lg text-gov-text max-w-xl">
                Powering Student Mobility with{" "}
                <strong>100,000 Electric Scooties</strong> Across Punjab.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <a
                    href="https://bikes.punjab.gov.pk/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Apply Now
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/status-check">Check Status Guide</Link>
                </Button>
              </div>

              {/* Bottom Hero Info Pills */}
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 rounded-lg bg-white/90 px-3.5 py-2.5 shadow-xs">
                  <Calendar className="h-5 w-5 text-gov-primary shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-gray-500">
                      Last Date / Update
                    </p>
                    <p className="text-sm font-bold text-black">
                      October 4, 2026
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-lg bg-white/90 px-3.5 py-2.5 shadow-xs">
                  <ShieldCheck className="h-5 w-5 text-gov-success shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-gray-500">
                      Helmet &amp; Safety Rods
                    </p>
                    <p className="text-sm font-bold text-gov-success">Free</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-lg bg-white/90 px-3.5 py-2.5 shadow-xs">
                  <Bike className="h-5 w-5 text-gov-primary shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-gray-500">
                      Monthly Installment
                    </p>
                    <p className="text-sm font-bold text-black">
                      Rs 3,028 • No Downpayment
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/70 bg-white/60 shadow-md">
                <Image
                  src="/images/ebike-scooty.jpg"
                  alt="CM Punjab Green Initiative Electric Scooty Pink and Black"
                  fill
                  className="object-contain p-2"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Green Eco Strip */}
        <div className="mt-3 rounded-lg bg-gov-primary px-4 py-2.5 text-center text-xs sm:text-sm font-medium text-white">
          Ride Eco Friendly &nbsp;•&nbsp; CM Punjab Youth Initiative &nbsp;•&nbsp;
          Transport and Masstransit Department &nbsp;•&nbsp; Ride Eco Friendly
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4">
        <AdSlot slotType="header" />
      </div>

      {/* MOVING PUNJAB FORWARD (Page 1 Middle) */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-gov-border bg-gov-surface shadow-sm">
              <Image
                src="/images/ebike-scooty.jpg"
                alt="Eco Friendly Ride CM Punjab Electric Scooties"
                fill
                className="object-contain p-4"
              />
              <div className="absolute bottom-3 right-3 rounded bg-gov-primary/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                ECO FRIENDLY RIDE
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gov-secondary">
                CMYI PHASE-2
              </p>
              <h2 className="font-heading text-[26px] md:text-[32px] font-bold text-black border-l-4 border-gov-primary pl-3 mt-1">
                Moving <span className="text-gov-primary">Punjab</span> Forward
              </h2>
              <p className="mt-2 text-base text-gov-text">
                Making everyday journeys easier, more accessible, and more
                empowering for students across Punjab.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Card className="border-gov-primary/20 bg-green-50/50">
                <CardContent className="p-5 flex flex-col justify-center items-start">
                  <Bike className="h-8 w-8 text-gov-success mb-2" />
                  <p className="text-xs font-medium text-gray-600">
                    Total E-Bikes
                  </p>
                  <p className="font-heading text-2xl font-bold text-gov-primary">
                    100,000
                  </p>
                </CardContent>
              </Card>

              <Card className="sm:col-span-2 border-gov-border">
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 text-sm">
                  <div className="space-y-1">
                    <p className="font-bold text-gov-primary">
                      • Rs. 90,000 Capital
                    </p>
                    <p className="text-gray-600">Subsidy by GoPb.</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-gov-primary">
                      • 0% Interest Rate
                    </p>
                    <p className="text-gray-600">for the Applicants</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-gov-primary">
                      • 3 Years Financing Period
                    </p>
                    <p className="text-gray-600">No Down Payment</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-gov-primary">
                      • Insurance, Registration
                    </p>
                    <p className="text-gray-600">&amp; token tax by GoPb</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* WHO CAN APPLY? YOUR JOURNEY STARTS HERE (Page 1 Bottom) */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <p className="text-xs font-bold uppercase tracking-wider text-gov-secondary">
          WHO CAN APPLY?
        </p>
        <h2 className="font-heading text-[24px] md:text-[28px] font-bold text-black border-l-4 border-gov-primary pl-3 mt-1">
          Your <span className="text-gov-primary">Journey Starts</span> Here
        </h2>
        <p className="mt-1 text-sm text-gray-600 mb-4">
          Check the eligibility requirements and see if you qualify.
        </p>

        <div className="rounded-xl border-b-4 border-r-4 border-gov-primary bg-gov-surface p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {QUICK_ELIGIBILITY.map((point, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-sm sm:text-base">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-gov-primary" />
                <span className="text-gov-text">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION PROCESS - A SIMPLE WAY TO APPLY (Page 2 Top Dark Banner) */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="rounded-2xl bg-gradient-to-br from-[#0f2922] via-[#123d32] to-[#01411C] p-6 sm:p-10 text-white shadow-lg">
          <p className="text-xs font-bold uppercase tracking-wider text-gov-gold">
            APPLICATION PROCESS
          </p>
          <h2 className="font-heading text-[26px] md:text-[32px] font-bold text-white mt-1 mb-6">
            A Simple Way To <span className="text-green-300">Apply</span>
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {APPLY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/15 bg-white/10 p-4 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-white/15 hover:border-gov-gold/60 hover:shadow-xl cursor-default"
              >
                <div>
                  <span className="inline-block rounded bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-gov-gold mb-2">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-base font-bold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/85 leading-relaxed break-words">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-center rounded-xl border border-dashed border-white/25 bg-white/5 p-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-white/10 hover:border-gov-gold/60 hover:shadow-xl">
              <Button asChild variant="gold" size="sm" className="w-full">
                <a
                  href="https://bikes.punjab.gov.pk/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* BILINGUAL ELIGIBILITY CRITERIA (Page 2 & 3) */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Sticky Box */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 rounded-xl bg-gov-surface p-6 border border-gov-border space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-gov-secondary">
                ELIGIBILITY CRITERIA
              </p>
              <h2 className="font-heading text-xl font-bold text-black border-l-4 border-gov-primary pl-3">
                The applicant shall meet the following Eligibility Requirements:
              </h2>
              <p
                dir="rtl"
                className="font-urdu text-lg text-gov-primary leading-loose pt-2"
              >
                درخواست گزار کے لیے درج ذیل شرائط پوری کرنا ضروری ہیں:
              </p>
            </div>
          </div>

          {/* Right Bilingual Rows */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gov-alert" />
              <p>
                <strong>Note:</strong> Students enrolled in federally chartered
                institutes, including their campuses, are not eligible to apply
                for this scheme.
              </p>
            </div>

            <div className="divide-y divide-gov-border rounded-xl border border-gov-border bg-white">
              {BILINGUAL_ELIGIBILITY.map((row) => (
                <div
                  key={row.enTitle}
                  className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
                >
                  <div className="space-y-1">
                    <h3 className="font-heading text-base font-bold text-black">
                      {row.enTitle}:
                    </h3>
                    <p className="text-sm text-gov-text border-l-2 border-gov-primary pl-3">
                      {row.enDesc}
                    </p>
                  </div>
                  <div dir="rtl" className="space-y-1 text-right">
                    <h3 className="font-urdu text-base font-bold text-gov-primary">
                      {row.urTitle}
                    </h3>
                    <p className="font-urdu text-sm text-gov-text leading-loose border-r-2 border-gov-primary pr-3">
                      {row.urDesc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4">
        <AdSlot slotType="in-article" />
      </div>

      {/* ELECTRIC SCOOTY TECHNICAL SPECIFICATIONS (Page 3) */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {TECH_SPECS.map((spec) => {
              const IconComp = spec.Icon;
              return (
                <Card key={spec.label} className="bg-gov-surface/70">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gov-primary/10 text-gov-primary">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <p className="text-xs text-gray-500">{spec.label}</p>
                    <p className="font-heading text-sm font-bold text-black">
                      {spec.value}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="lg:col-span-4 text-center space-y-4">
            <div className="text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-gov-secondary">
                ELECTRIC SCOOTY
              </p>
              <h2 className="font-heading text-2xl font-bold text-black border-l-4 border-gov-primary pl-3">
                Technical <span className="text-gov-primary">Specifications</span>
              </h2>
            </div>

            <div className="relative mx-auto aspect-square max-w-[280px] rounded-xl border border-gov-border bg-white p-4">
              <Image
                src="/images/ebike-scooty.jpg"
                alt="Electric Scooty 72V 30Ah Technical Specifications"
                fill
                className="object-contain p-3"
              />
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-3">
                <span
                  className="h-6 w-6 rounded-full bg-pink-300 border border-gray-300"
                  title="Pink"
                />
                <span
                  className="h-6 w-6 rounded-full bg-black border border-gray-300"
                  title="Black"
                />
              </div>
              <span className="text-xs font-semibold text-gray-600">
                Available Colors: Pink &amp; Black
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE E-BIKE INSTALLMENT & SUBSIDY CALCULATOR */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-2 space-y-8">
        <EBikeCalculator />
        <RejectionShield />
      </section>

      {/* PORTAL STATUS DECODER & VIRAL SHARE (AdSense-Safe Educational Guide) */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="rounded-2xl border-2 border-gov-primary/15 bg-gov-surface/50 p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gov-secondary">
                APPLICATION DASHBOARD GUIDE
              </p>
              <h2 className="font-heading text-2xl font-bold text-black border-l-4 border-gov-primary pl-3 mt-1">
                Portal Status Decoder (<span className="text-gov-primary">Verified vs Pending</span>)
              </h2>
              <p className="text-sm text-gov-text mt-1.5">
                Official portal par login karne ke baad aapko jo statuses nazar aate hain, unka asal matlab aur agla qadam yahan samjhein:
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Button asChild size="sm">
                <a
                  href="https://bikes.punjab.gov.pk/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open bikes.punjab.gov.pk
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="sm" variant="outline">
                <a
                  href="https://wa.me/?text=CM%20Punjab%20E-Bike%20Phase%203%20Status%20Check%20Guide%20%26%20Bank%20Pending%20Solution%20dekhein%3A%20https%3A%2F%2Fwww.honhaarebikes.com%2Fe-bike-scheme-phase-3%2F"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Share2 className="h-4 w-4 text-gov-primary" />
                  Share on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border border-green-200 bg-white">
              <CardContent className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-gray-500">
                    License Verification
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-700">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                  </span>
                </div>
                <p className="text-sm font-semibold text-black">
                  Driving / Learner License Approved
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Aapka valid driving license, learner permit ya juvenile permit Punjab Police / DLIMS database se match ho chuka hai. Is stage par koi mazeed action zaroori nahi.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-green-200 bg-white">
              <CardContent className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-gray-500">
                    Student Bonafide
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-700">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                  </span>
                </div>
                <p className="text-sm font-semibold text-black">
                  University / College Confirmation
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Aapke educational institute ne tasdeeq kar di hai ke aap regular enrolled student hain. Ab aapka case Bank of Punjab (BOP) verification ke liye aagay bhej diya gaya hai.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-amber-200 bg-white">
              <CardContent className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-gray-500">
                    Bank Status
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700">
                    <Clock className="h-3.5 w-3.5" /> Pending
                  </span>
                </div>
                <p className="text-sm font-semibold text-black">
                  BOP Guarantor &amp; Credit Check
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Bank of Punjab (BOP) aapke guarantor ki income aur SIM ownership verify kar raha hai. Guarantor ka mobile number active rakhein aur kisi bhi BOP verification call/SMS ko miss na karein.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQS SECTION (Page 3 & 4) */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="rounded-xl bg-gov-surface p-6 border border-gov-border space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gov-secondary">
                FAQS
              </p>
              <h2 className="font-heading text-2xl font-bold text-black border-l-4 border-gov-primary pl-3">
                Questions? We&apos;ve Got Answers.
              </h2>
              <p className="text-sm text-gov-text pt-1">
                Get clear answers about the scheme, from applying to getting
                your bike.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <Accordion
              type="single"
              collapsible
              defaultValue="faq-0"
              className="rounded-xl border border-gov-border px-5"
            >
              {EBIKE_FAQS.map((item, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Support Strip */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-gov-border bg-gov-surface p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gov-primary text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Official Email Support</p>
                  <p className="text-sm font-bold text-black">
                    support@bikes.punjab.gov.pk
                  </p>
                </div>
              </div>
              <Button asChild size="sm">
                <a
                  href="https://bikes.punjab.gov.pk/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Official Portal (bikes.punjab.gov.pk)
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
