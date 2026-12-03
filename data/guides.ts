export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface GuideSection {
  id: string;
  heading: string;
  urduNote?: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GuideArticle {
  slug: string;
  title: string;
  urduTitle: string;
  metaTitle: string;
  metaDescription: string;
  author: string;
  date: string;
  readingTime: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  image?: string;
  overview: {
    label: string;
    value: string;
  }[];
  sections: GuideSection[];
  faqs: GuideFAQ[];
}

export const HONHAAR_GUIDE: GuideArticle = {
  slug: "/honhaar-scholarship-2026",
  title: "Honhaar Scholarship 2026 Apply Online – Complete Eligibility, Documents & Step-by-Step Guide",
  urduTitle: "ہونہار سکالرشپ 2026: مکمل اہلیت، دستاویزات اور آن لائن اپلائی کرنے کا طریقہ",
  metaTitle: "Honhaar Scholarship 2026 Apply Online | Eligibility, Last Date & Guide - Honhaar Ebikes",
  metaDescription:
    "Complete guide for Honhaar Scholarship 2026 apply online: 50,000 scholarships, 100% tuition fee coverage, eligibility, documents, and official portal link.",
  author: "Sargodha Student Team",
  date: "December 2, 2026",
  readingTime: "6 min read",
  officialPortalUrl: "https://honhaarscholarship.punjabhec.gov.pk/",
  officialPortalLabel: "Apply on Official Honhaar Portal",
  overview: [
    { label: "Scheme Name", value: "CM Punjab Honhaar Merit Scholarship Programme" },
    { label: "Total Scholarships", value: "50,000 Deserving Students" },
    { label: "Tuition Fee Coverage", value: "100% Full Tuition Fee Free" },
    { label: "Family Income Limit", value: "Less than Rs 350,000 per month" },
    { label: "Last Date", value: "9 November 2026 (Verification & Phase 2 Active)" },
    { label: "Official Website", value: "honhaarscholarship.punjabhec.gov.pk" },
    { label: "Status", value: "Open / Active" },
  ],
  sections: [
    {
      id: "what-is-honhaar",
      heading: "What is the Honhaar Scholarship 2026 Programme?",
      urduNote: "ہونہار سکالرشپ پروگرام کیا ہے اور یہ طلبہ کی کیسے مدد کرتا ہے؟",
      paragraphs: [
        "The Chief Minister Punjab Honhaar Merit Scholarship Programme is one of the largest higher-education financial support initiatives in Pakistan's history. Launched by the Government of Punjab in collaboration with the Punjab Higher Education Commission (PHEC), the programme awards 50,000 merit-based scholarships to talented undergraduate students who face financial barriers in completing their degree.",
        "Unlike partial stipends that only cover books or transport, Honhaar Scholarship covers 100% of your university tuition fee for the full duration of your 4-year or 5-year BS degree programme. Students enrolled in 65 public-sector universities, selected private universities (such as LUMS, FAST, COMSATS, UMT, UCP), and 16 medical and dental colleges across Punjab can benefit from this opportunity.",
      ],
    },
    {
      id: "eligibility",
      heading: "Eligibility Criteria for Honhaar Scholarship 2026",
      urduNote: "کون سے طلبہ اس سکالرشپ کے لیے اہل ہیں؟",
      paragraphs: [
        "Before starting your online application on the official PHEC portal, verify that you meet all official requirements. Applications with incomplete domicile or income mismatch are automatically rejected during university scrutiny.",
      ],
      bullets: [
        "Domicile: Applicant must hold a valid domicile of any district in Punjab.",
        "Age Limit: Maximum age should not exceed 22 years on the closing date of application.",
        "Family Income: Monthly family income from all sources must be less than Rs 350,000 (affidavit required).",
        "Enrollment: Must be newly enrolled in Fall 2026 (1st or 2nd semester) in an eligible BS/MBBS/BDS discipline.",
        "Minimum Marks: At least 75% to 80% in FSc / Intermediate (varies slightly by public vs medical/private university).",
      ],
      table: {
        headers: ["University Category", "Minimum FSc / Inter Marks", "Fee Coverage", "Domicile"],
        rows: [
          ["Public Sector Universities (e.g., UOS, PU, UET)", "70% - 75%+", "100% Tuition Fee", "Punjab"],
          ["Medical & Dental Colleges (MBBS/BDS)", "80%+", "100% Tuition Fee", "Punjab"],
          ["Selected Private Universities", "75% - 80%+", "100% Tuition Fee (up to ceiling)", "Punjab"],
          ["HED Colleges (BS Programmes)", "65% - 70%+", "100% Tuition Fee", "Punjab"],
        ],
      },
    },
    {
      id: "documents",
      heading: "Required Documents Checklist",
      urduNote: "اپلائی کرنے سے پہلے یہ ضروری کاغذات تیار رکھیں",
      paragraphs: [
        "Keep clear scanned copies (PDF or JPG under 2MB) of the following documents ready before visiting the official portal. Blurry scans are one of the top reasons for verification delays.",
      ],
      bullets: [
        "Student CNIC or B-Form (clear front and back scan)",
        "Father / Guardian CNIC copy",
        "Punjab Domicile Certificate",
        "Matric and FSc / Intermediate Result Cards (attested copies)",
        "University Admission Letter / Paid Fee Challan",
        "Monthly Family Income Affidavit on Rs 50/100 Stamp Paper",
        "Latest Electricity / Gas Bill (for income verification)",
      ],
    },
    {
      id: "how-to-apply",
      heading: "How to Apply Step-by-Step on Official Honhaar Portal",
      urduNote: "آن لائن اپلائی کرنے کا مکمل اور آسان طریقہ",
      paragraphs: [
        "For your privacy and security, Honhaar Ebikes.com never asks for your CNIC or portal password. Follow these safe steps directly on the official government website:",
      ],
      bullets: [
        "Step 1: Visit the official portal at honhaarscholarship.punjabhec.gov.pk.",
        "Step 2: Click on 'Register' and create your account using your valid CNIC, email address, and active mobile number.",
        "Step 3: Log in to your dashboard and fill out Personal Details, Academic Record (Matric & FSc marks), and University Enrollment info.",
        "Step 4: Enter Family Monthly Income details accurately (must be below Rs 350,000).",
        "Step 5: Upload scanned copies of your documents and review every field carefully.",
        "Step 6: Click 'Submit Application' and download/print the confirmation slip for your university's Financial Aid Office.",
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common Mistakes Students Make (Avoid These!)",
      paragraphs: [
        "Hundreds of deserving students lose their scholarship during university scrutiny because of simple errors. Double-check these before clicking submit:",
      ],
      bullets: [
        "Entering wrong FSc obtained marks or total marks (always match your official board result card).",
        "Using a friend's or cyber cafe's mobile number instead of your own/parent's active SIM.",
        "Uploading an unsigned income affidavit or missing Stamp Paper attestation.",
        "Waiting until the final hour when the government server experiences heavy traffic.",
      ],
    },
  ],
  faqs: [
    {
      question: "Can 3rd or 6th semester students apply for Honhaar Scholarship 2026?",
      answer:
        "No, the standard Honhaar Scholarship intake primarily targets newly admitted undergraduate students (1st/2nd semester) as notified by PHEC for the current academic cycle. Check your university's Financial Aid Office notice for semester-specific exceptions.",
    },
    {
      question: "Does Honhaar Scholarship cover hostel and mess charges?",
      answer:
        "No. The scholarship covers 100% of the official university tuition fee only. Hostel, transport, and personal living expenses are borne by the student.",
    },
    {
      question: "What if I already paid my 1st semester fee?",
      answer:
        "If you are selected after university and PHEC verification, your university adjusts or refunds the paid tuition fee according to PHEC disbursement rules.",
    },
    {
      question: "Is there any application fee for Honhaar Scholarship?",
      answer:
        "No! Applying on honhaarscholarship.punjabhec.gov.pk is 100% free. Beware of agents or fake websites asking for money or passwords.",
    },
  ],
};

export const EBIKE_GUIDE: GuideArticle = {
  slug: "/e-bike-scheme-phase-3",
  title: "CM Punjab E-Bike Scheme Phase 3 – December 2026 Distribution, Installment Plan & Status Check",
  urduTitle: "سی ایم پنجاب ای بائیک سکیم فیز 3: دسمبر 2026 اپڈیٹ، اقساط اور سٹیٹس چیک کرنے کا طریقہ",
  metaTitle: "CM Punjab E-Bike Scheme Phase 3 | December 2026 Update & Status Check - Honhaar Ebikes",
  metaDescription:
    "CM Punjab E-Bike Scheme Phase 3 December 2026 update: 100,000 bikes, Rs 199,000 price, Rs 90,000 subsidy, Rs 3,028 monthly installment, and CNIC status check guide.",
  author: "Sargodha Student Team",
  date: "December 2, 2026",
  readingTime: "6 min read",
  officialPortalUrl: "https://bikes.punjab.gov.pk/",
  officialPortalLabel: "Check Status on Official Portal",
  overview: [
    { label: "Scheme Name", value: "CM Punjab Youth E-Bike Scheme Phase 3" },
    { label: "Total Bikes", value: "100,000 Electric & Petrol Bikes" },
    { label: "Total Bike Price", value: "Rs 199,000 (Approx. E-Bike Base)" },
    { label: "Government Subsidy", value: "Rs 90,000 Interest-Free Subsidy" },
    { label: "Monthly Installment", value: "Rs 3,028 per month (36 Months)" },
    { label: "Distribution Date", value: "Starting 15 December 2026" },
    { label: "Official Website", value: "bikes.punjab.gov.pk" },
  ],
  sections: [
    {
      id: "december-update",
      heading: "Latest December 2026 Update – Distribution Starting 15 December",
      urduNote: "دسمبر 2026 کی تازہ ترین اپڈیٹ: بائیکس کی تقسیم کب شروع ہو گی؟",
      paragraphs: [
        "According to the latest Transport Department updates for December 2026, the verification and balloting process for CM Punjab E-Bike Scheme Phase 3 is in its final stage, with physical distribution scheduled to begin from 15 December 2026 across major Punjab districts including Lahore, Sargodha, Faisalabad, Rawalpindi, and Multan.",
        "This phase expands the initiative to 100,000 bikes to help college/university students and eligible government employees commute affordably without bearing heavy fuel costs or bank markup.",
      ],
    },
    {
      id: "installment-plan",
      heading: "E-Bike Price, Rs 90,000 Subsidy & Monthly Installment Plan",
      urduNote: "ای بائیک کی قیمت، سرکاری سبسڈی اور ماہانہ قسط کی تفصیل",
      paragraphs: [
        "The Punjab Government provides an interest-free financing model through Bank of Punjab (BOP) with a massive Rs 90,000 subsidy so students can easily afford monthly payments:",
      ],
      table: {
        headers: ["Component", "Electric Bike (Students)", "Petrol Bike Option"],
        rows: [
          ["Reference Bike Price", "Rs 199,000", "Rs 150,000 - 160,000"],
          ["Government Subsidy", "Rs 90,000", "Interest-Free Markup Covered"],
          ["Down Payment", "Rs 0 (No Down Payment)", "Low / Subsidized Down Payment"],
          ["Monthly Installment", "Rs 3,028 / month", "Rs 4,800 - 5,200 / month"],
          ["Installment Duration", "36 Months (3 Years)", "24 Months (2 Years)"],
        ],
      },
    },
    {
      id: "eligibility",
      heading: "Who Can Apply? Eligibility for Students & Government Employees",
      urduNote: "اہلیت کا معیار: طلبہ اور سرکاری ملازمین کے لیے شرائط",
      paragraphs: [
        "To ensure fair distribution across Punjab, the Transport Department verifies academic enrollment and driving license records before final approval:",
      ],
      bullets: [
        "Age: Applicant must be at least 18 years old.",
        "Student Status: Must be a regular student of a recognized university or degree college in Punjab.",
        "Driving License: Valid learner's permit or permanent motorcycle driving license is mandatory.",
        "Domicile: Valid Punjab CNIC / Domicile required.",
        "Bank Guarantor: Parent/guardian CNIC and basic income verification for Bank of Punjab installment agreement.",
      ],
    },
    {
      id: "status-check-guide",
      heading: "How to Check E-Bike Scheme Status by CNIC",
      urduNote: "اپنے شناختی کارڈ نمبر سے ای بائیک درخواست کا سٹیٹس کیسے چیک کریں؟",
      paragraphs: [
        "You do not need to visit any agent or office to check your application status. Use the official Transport Department portal safely:",
      ],
      bullets: [
        "Step 1: Open the official website bikes.punjab.gov.pk.",
        "Step 2: Click on 'Applicant Login' or 'Check Application Status'.",
        "Step 3: Enter your 13-digit CNIC number (e.g., 35202-1234567-1) and your registered portal password.",
        "Step 4: Complete the security captcha and view your status (Pending, Verified, Balloted, or Ready for Delivery).",
        "Helpline: For official complaints or delivery center inquiries, contact the Punjab Transport Helpline at 042-99212260.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is there any down payment for the E-Bike under Rs 3,028 monthly plan?",
      answer:
        "Under the subsidized E-Bike plan (Rs 199,000 price with Rs 90,000 government subsidy), the remaining amount is divided across 36 interest-free monthly installments of Rs 3,028 with no heavy down payment.",
    },
    {
      question: "How can female students apply for the Pink Electric Scooty?",
      answer:
        "Female students enrolled in Punjab universities/colleges have a dedicated quota in the E-Bike Scheme. Select the 'Female / Electric Scooty' option when registering on bikes.punjab.gov.pk.",
    },
    {
      question: "Can I check my E-Bike status on Honhaar Ebikes.com?",
      answer:
        "Honhaar Ebikes.com is an informational portal only. We provide a step-by-step guide and direct safe link to bikes.punjab.gov.pk — we never store your CNIC or ask for your official portal password.",
    },
  ],
};
