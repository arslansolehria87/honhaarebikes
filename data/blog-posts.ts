import { GuideFAQ, GuideSection } from "@/data/guides";

export interface BlogPost {
  slug: string;
  title: string;
  urduTitle: string;
  category: "Education" | "Transport" | "Housing" | "Agriculture & Welfare";
  image: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  date: string;
  readingTime: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  overview: { label: string; value: string }[];
  sections: GuideSection[];
  faqs: GuideFAQ[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "cm-maryam-nawaz-launches-punjab-ebike-distribution-punjab-stadium-dec-30-2026",
    title: "CM Maryam Nawaz Formally Launches Punjab E-Bike Phase 2 Distribution at Punjab Stadium (Dec 30, 2026)",
    urduTitle: "وزیر اعلیٰ مریم نواز نے پنجاب اسٹیڈیم لاہور میں ای بائیک فیز 2 کی تقسیم کا باضابطہ آغاز کر دیا (30 دسمبر 2026)",
    category: "Transport",
    image: "/images/ebike-scooty.jpg",
    excerpt:
      "CM Maryam Nawaz Sharif formally launched the CM Punjab E-Bike Scheme Phase 2 distribution rollout on December 30, 2026, at Punjab Stadium, Lahore, with 3,300+ students invited for the initial Lahore rollout and district deliveries expanding through April 2027.",
    metaTitle: "CM Punjab E-Bike Phase 2 Distribution Launched Dec 30, 2026 | Punjab Stadium Lahore",
    metaDescription:
      "Official Dec 30, 2026 update: CM Maryam Nawaz launches CM Punjab E-Bike Phase 2 distribution at Punjab Stadium Lahore. Check Event Information Pack, Rs. 90,000 subsidy, Rs. 3,028/month installment, and April 2027 district rollout details.",
    date: "December 30, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://bikes.punjab.gov.pk",
    officialPortalLabel: "Check CNIC & Download Event Pack on bikes.punjab.gov.pk",
    overview: [
      { label: "Launch Date & Venue", value: "December 30, 2026 — Punjab Stadium, Lahore" },
      { label: "Initial Lahore Rollout", value: "3,300+ Verified Students" },
      { label: "Other Punjab Districts", value: "Phased Rollout Through April 2027" },
      { label: "Subsidy & Installment", value: "Rs. 90,000 Subsidy | ~Rs. 3,028/mo (36 mos, 0% markup)" },
    ],
    sections: [
      {
        id: "punjab-stadium-launch-dec-30",
        heading: "Punjab Stadium Lahore Launch Ceremony (December 30, 2026)",
        urduNote: "وزیر اعلیٰ مریم نواز نے 30 دسمبر 2026 کو پنجاب اسٹیڈیم لاہور میں ای بائیک فیز 2 کی تقسیم کا باضابطہ آغاز کر دیا۔ ابتدائی مرحلے میں 3,300 سے زائد طلبہ کو مدعو کیا گیا۔",
        bullets: [
          "The Government of Punjab formally began Phase 2 electric bike distribution on December 30, 2026, at Punjab Stadium, Lahore, inaugurated by Chief Minister Maryam Nawaz Sharif.",
          "Over 3,300 verified students were invited for the opening Lahore distribution rollout.",
          "Following the Lahore launch, deliveries across other Punjab districts will expand in phases through April 2027.",
        ],
      },
      {
        id: "event-information-pack-requirement",
        heading: "Event Information Pack Requirement via bikes.punjab.gov.pk",
        urduNote: "تقریب میں شریک طلبہ کو ہدایت کی گئی کہ وہ bikes.punjab.gov.pk سے شناختی کارڈ کے ذریعے اپنا ایونٹ انفارمیشن پیک ڈاؤن لوڈ اور پرنٹ کر کے ساتھ لائیں۔",
        bullets: [
          "Students attending the Punjab Stadium ceremony were instructed to download and carry a printed Event Information Pack using their CNIC on bikes.punjab.gov.pk.",
          "Applicants awaiting allotment in upcoming district batches should monitor their CNIC dashboard on bikes.punjab.gov.pk for batch schedule updates.",
        ],
      },
      {
        id: "subsidy-installment-terms-dec-30",
        heading: "Subsidy, Installment & Coverage Terms",
        urduNote: "حکومتِ پنجاب ای بائیک پر 90,000 روپے سبسڈی، زیرو ڈاؤن پیمنٹ، بلاسود 36 ماہ کی اقساط اور انشورنس و رجسٹریشن کی سہولت فراہم کر رہی ہے۔",
        bullets: [
          "Total E-Bike Price: Rs. 199,000",
          "Government Capital Subsidy: Rs. 90,000",
          "Down Payment & Markup: Rs. 0 down payment and 0% interest",
          "Monthly Installment: Approx. Rs. 3,028/month over 36 months",
          "Government-Covered Extras: Insurance, registration, and token taxes covered by the Government of Punjab",
        ],
      },
    ],
    faqs: [
      {
        question: "When did CM Punjab E-Bike Phase 2 distribution officially start?",
        answer:
          "CM Maryam Nawaz Sharif formally launched Phase 2 E-Bike distribution on December 30, 2026, at Punjab Stadium, Lahore, with 3,300+ students invited for the initial Lahore rollout."
      },
      {
        question: "What document was required for the Punjab Stadium ceremony?",
        answer:
          "Invited students were instructed to carry a printed Event Information Pack downloaded via their CNIC from bikes.punjab.gov.pk."
      },
      {
        question: "When will other Punjab districts receive Phase 2 E-Bikes?",
        answer:
          "After the December 30, 2026 Lahore launch, deliveries will expand across other Punjab districts in phases through April 2027."
      }
    ]
  },
  {
    slug: "cm-punjab-ebike-phase-2-delivery-dec-30-and-verification-pending-helpline-2026",
    image: "/images/ebike-delivery-challan.jpg",
    title: "CM Punjab E-Bike Phase 2 Delivery Starts Dec 30 & Verification Pending Helpline (2026)",
    urduTitle: "سی ایم پنجاب ای بائیک فیز 2 ڈلیوری 30 دسمبر سے شروع — Verification Pending طلبہ فوری ہیلپ لائن پر رابطہ کریں",
    category: "Transport",
    excerpt:
      "Punjab Education Minister Rana Sikandar Hayat announced E-Bike Phase 2 physical distribution begins December 30, 2026. Students with 'Verification Pending' or missed reference calls must contact 042-99030288 immediately.",
    metaTitle: "CM Punjab E-Bike Delivery Dec 30 & Verification Pending Helpline 2026",
    metaDescription:
      "CM Punjab E-Bike Phase 2 bike delivery begins December 30, 2026. Check your CNIC ballot status at bikes.punjab.gov.pk/ballot-result and resolve Verification Pending via 042-99030288.",
    date: "December 27, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://bikes.punjab.gov.pk/ballot-result",
    officialPortalLabel: "Check E-Bike Ballot & Verification Status",
    overview: [
      { label: "Delivery Rollout Date", value: "December 30, 2026" },
      { label: "Official Status Portal", value: "bikes.punjab.gov.pk/ballot-result" },
      { label: "Reference Verification Helpline", value: "042-99030288" },
      { label: "Official Support Email", value: "support@bikes.punjab.gov.pk" },
    ],
    sections: [
      {
        id: "dec-30-ebike-delivery-rollout",
        heading: "CM Punjab E-Bike Phase 2 Physical Delivery Begins December 30, 2026",
        urduNote: "صوبائی وزیر تعلیم رانا سکندر حیات کے اعلان کے مطابق منتخب طلبہ کو الیکٹرک بائیکس کی فزیکل ڈلیوری 30 دسمبر 2026 سے شروع کی جا رہی ہے۔",
        bullets: [
          "1. Punjab Education Minister Rana Sikandar Hayat confirmed that physical handover and distribution of electric bikes to verified Phase 2 students starts on December 30, 2026.",
          "2. The Transport Department did not issue a general division-wise PDF list; students must check their individual status (Selected or Waiting List) at bikes.punjab.gov.pk/ballot-result using their 13-digit CNIC without dashes.",
          "3. Selected students must complete Bank of Punjab (BOP) interest-free loan documentation and guarantor biometric verification before final bike handover.",
        ],
      },
      {
        id: "resolve-verification-pending-calls",
        heading: "Urgent Action for 'Verification Pending' or 'Failed' Reference Status",
        urduNote: "جن طلبہ کے پورٹل پر Verification Pending یا Failed آ رہا ہے، ان کے ضامن/ریفرنس فوری طور پر 042-99030288 پر کال کر کے تصدیق مکمل کروائیں ورنہ کوٹہ ویٹنگ لسٹ کو منتقل ہو سکتا ہے۔",
        bullets: [
          "If your portal status shows 'Verification Pending' or 'Failed' because your designated references missed verification calls, have your reference call the official helpline 042-99030288 immediately.",
          "Unverified allocations risk being reassigned to students on the waiting list once distribution begins.",
          "For portal discrepancies or support requests, email the Transport Department directly at support@bikes.punjab.gov.pk.",
        ],
      },
    ],
    faqs: [
      {
        question: "When will CM Punjab E-Bike Phase 2 distribution start?",
        answer: "According to Punjab Education Minister Rana Sikandar Hayat, physical delivery and distribution of electric bikes to verified selected students begins on December 30, 2026.",
      },
      {
        question: "What should I do if my E-Bike status says 'Verification Pending'?",
        answer: "If your status is 'Verification Pending' or 'Failed' due to missed reference verification calls, ask your designated reference to immediately call 042-99030288 or email support@bikes.punjab.gov.pk before your slot passes to the waiting list.",
      },
    ],
  },
  {
    slug: "honhaar-scholarship-phase-3-merit-list-selected-students-verification-dec-2026",
    image: "/images/honhaar-merit-scrutiny.jpg",
    title: "Honhaar Scholarship Phase 3 Merit Lists & Selected Students Verification (Dec 2026)",
    urduTitle: "ہونہار سکالرشپ فیز 3 میرٹ لسٹیں جاری — منتخب طلبہ اپنا سٹیٹس اور دستاویزات تصدیق کیسے چیک کریں",
    category: "Education",
    excerpt:
      "Honhaar Scholarship Phase 3 provisional merit lists are rolling out across universities. Check your selection status by CNIC or Application ID on honhaarscholarship.punjabhec.gov.pk and prepare scrutiny documents.",
    metaTitle: "Honhaar Scholarship Phase 3 Merit List & Status Check (Dec 2026)",
    metaDescription:
      "Check Honhaar Scholarship Phase 3 provisional merit list and selected student status via CNIC or Application ID on honhaarscholarship.punjabhec.gov.pk, plus required Financial Aid Office scrutiny documents.",
    date: "December 24, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://honhaarscholarship.punjabhec.gov.pk/",
    officialPortalLabel: "Check Selection Status on Official PHEC Portal",
    overview: [
      { label: "Official Portal", value: "honhaarscholarship.punjabhec.gov.pk" },
      { label: "Lookup Method", value: "CNIC (No Dashes) or Application ID" },
      { label: "Next Step", value: "University Financial Aid / Scrutiny Verification" },
      { label: "PHEC Helpline", value: "042-99231903 / 042-99231904" },
    ],
    sections: [
      {
        id: "how-to-check-phase-3-selection",
        heading: "How to Check Your Honhaar Scholarship Phase 3 Selection Status",
        urduNote: "طلبہ اپنا 13 ہندسوں کا شناختی کارڈ نمبر (ڈیش کے بغیر) یا ایپلیکیشن آئی ڈی درج کر کے آفیشل پورٹل پر اپنی سلیکشن کا سٹیٹس چیک کر سکتے ہیں۔",
        bullets: [
          "1. Visit the official Punjab Higher Education Commission portal at honhaarscholarship.punjabhec.gov.pk.",
          "2. Open the Status Check tool and search using your Application ID or 13-digit CNIC number (entered without dashes).",
          "3. Also check the official website and Financial Aid notice board of your own university (e.g., PU, BZU, IUB, UET, or affiliated public/private HEIs), as provisional merit lists are published institution-by-institution.",
          "4. If your status shows Provisionally Selected or Under Scrutiny, contact your campus Focal Person immediately for physical document verification dates.",
        ],
      },
      {
        id: "required-scrutiny-documents",
        heading: "Documents Required for Institutional Scrutiny & Final Award",
        urduNote: "پروویژنل میرٹ لسٹ میں نام آنے کے بعد یونیورسٹی کے فنانشل ایڈ آفس میں اصل اور کاپی دستاویزات کی فزیکل تصدیق کروانا لازمی ہے۔",
        bullets: [
          "Printed Honhaar Scholarship online application form",
          "Applicant CNIC / B-Form, Student ID card, and Punjab Domicile",
          "Matric and Intermediate (FA/FSc/ICS) verified result cards",
          "Father/Guardian Income Certificate or required e-stamp affidavit + recent household utility bills",
          "Official PHEC Helpdesk (if portal issues occur): 042-99231903 / 042-99231904 or honhaar@punjabhec.gov.pk",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can I check if my name is on the Honhaar Scholarship Phase 3 Merit List?",
        answer: "Check your individual status directly at honhaarscholarship.punjabhec.gov.pk using your Application ID or CNIC (without dashes), and also check your university's official Financial Aid / Scholarships notice board.",
      },
      {
        question: "What should provisionally selected students do next?",
        answer: "Print your Honhaar application form and report to your university's Financial Aid Office / Focal Person with original and attested copies of Matric/Inter result cards, CNIC/B-Form, Domicile, Income Affidavit, and utility bills for physical scrutiny.",
      },
    ],
  },
  {
    slug: "cm-maryam-nawaz-apple-laptop-and-honhaar-178000-expansion-dec-2026",
    image: "/images/honhaar-scholarship.jpg",
    title: "CM Maryam Nawaz Apple Laptop Scheme & Honhaar 178,000 Expansion (Dec 2026)",
    urduTitle: "سی ایم مریم نواز ایپل لیپ ٹاپ سکیم اور ہونہار سکالرشپ 178,000 طلبہ تک توسیع — دسمبر 2026 اپڈیٹ",
    category: "Education",
    excerpt:
      "Mid-December 2026 Punjab HED update: CM Maryam Nawaz approves Apple laptops (Blue for boys, Pink for girls) and scales Honhaar Scholarship up to 178,000 students including Sindh merit seats.",
    metaTitle: "CM Maryam Nawaz Apple Laptop & Honhaar 178,000 Update 2026",
    metaDescription:
      "Latest Dec 2026 official Punjab HED update: CM Maryam Nawaz approves Apple laptops (Blue/Pink), considers Intermediate students, and expands Honhaar Scholarship to 178,000 students.",
    date: "December 16, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://cmlaptophed.punjab.gov.pk/",
    officialPortalLabel: "Check Official HED Portal (cmlaptophed.punjab.gov.pk)",
    overview: [
      { label: "Laptop Policy", value: "Apple Laptops Approved (Blue & Pink)" },
      { label: "Intermediate Quota", value: "Under Consideration (Portal Not Yet Open)" },
      { label: "Honhaar Expansion", value: "Up to 178,000 Students (Includes Sindh Merit)" },
      { label: "Official Portals", value: "cmlaptophed.punjab.gov.pk / honhaarscholarship.punjabhec.gov.pk" },
    ],
    sections: [
      {
        id: "apple-laptop-decision",
        heading: "CM Punjab Approves Apple Laptops (Blue & Pink) Under Laptop Scheme",
        urduNote: "وزیر اعلیٰ پنجاب مریم نواز نے ہائر ایجوکیشن ڈیپارٹمنٹ کے اجلاس میں طلبہ کے لیے ایپل لیپ ٹاپ (لڑکوں کے لیے نیلا اور لڑکیوں کے لیے گلابی) دینے کی منظوری دے دی ہے۔",
        paragraphs: [
          "In a Higher Education Department (HED) review meeting chaired by Chief Minister Maryam Nawaz Sharif in Lahore in mid-December 2026, the Punjab government approved providing advanced Apple laptops to deserving students, featuring blue devices for male students and pink devices for female students.",
          "The HED also reviewed ~250,000 accumulated applications and agreed to consider expanding eligibility to Intermediate students on strict merit. Note: New online registration for Intermediate students is still under consideration and NOT open yet; cmlaptophed.punjab.gov.pk currently shows Phase II submissions closed while division-wise distribution continues.",
        ],
      },
      {
        id: "honhaar-178000-expansion",
        heading: "Honhaar Scholarship Scaled to 178,000 Students & Sindh Inclusion",
        urduNote: "ہونہار سکالرشپ کا دائرہ کار 178,000 طلبہ تک بڑھانے اور سندھ کے میرٹ طلبہ کو بھی شامل کرنے کی منظوری دی گئی ہے۔",
        paragraphs: [
          "During the same mid-December 2026 education review, the Punjab government approved scaling Honhaar Scholarship financial assistance to 178,000 eligible students and extending merit-based seats to students from Sindh alongside existing regional quotas.",
          "Independent Portal Note: HonhaarEbikes.com is an independent informational guide. Always verify official merit lists and application openings directly at honhaarscholarship.punjabhec.gov.pk and cmlaptophed.punjab.gov.pk.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are applications open for the new Apple Laptop Scheme or Intermediate students?",
        answer: "Not yet. While CM Maryam Nawaz approved Apple laptops and Intermediate inclusion is under consideration, cmlaptophed.punjab.gov.pk currently shows Phase II application submission closed. Beware of fake registration links.",
      },
      {
        question: "How many students are covered under the expanded Honhaar Scholarship?",
        answer: "Following the December 2026 review meeting, directions were issued to expand Honhaar Scholarship coverage to 178,000 eligible students, including merit-based seats for Sindh.",
      },
    ],
  },
  {
    slug: "ebike-bop-9267-sms-guarantor-biometric-physical-verification-2026",
    image: "/images/ebike-bop-status.jpg",
    title: "CM Punjab E-Bike BOP 9267 SMS, Guarantor Biometric & Dec 15 Delivery Alert (2026)",
    urduTitle: "ای بائیک سکیم BOP 9267 میسج اور ضامن کی بائیو میٹرک و فزیکل تصدیق لازمی — 15 دسمبر ڈلیوری الرٹ",
    category: "Transport",
    excerpt:
      "Selected in the Dec 9 E-Bike Ballot? Read the urgent Punjab Transport Department & Bank of Punjab (9267 SMS) rules on mandatory Guarantor Biometric and Physical Verification before Dec 15 batch delivery.",
    metaTitle: "E-Bike BOP 9267 SMS & Guarantor Biometric Verification Guide (Dec 2026)",
    metaDescription:
      "Complete guide to CM Punjab E-Bike BOP 9267 SMS, mandatory guarantor biometric and physical verification, Dec 15 batch-wise bike delivery, and waiting list promotion.",
    date: "December 12, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://bikes.punjab.gov.pk/ballot-result",
    officialPortalLabel: "Check Ballot & BOP Status on bikes.punjab.gov.pk",
    overview: [
      { label: "Official Bank SMS", value: "9267 (Bank of Punjab - BOP)" },
      { label: "Mandatory Step 1", value: "Guarantor Biometric Verification" },
      { label: "Mandatory Step 2", value: "Physical Verification (Student + Guarantor)" },
      { label: "Batch Handover Start", value: "December 15, 2026 (District-wise)" },
    ],
    sections: [
      {
        id: "bop-9267-sms-meaning",
        heading: "What Does the Bank of Punjab (9267) SMS Mean After E-Bike Balloting?",
        urduNote: "قرعہ اندازی میں نام آنے کے بعد بینک آف پنجاب کے آفیشل کوڈ 9267 سے آنے والا ایس ایم ایس قرض کی کارروائی مکمل کرنے کی دعوت ہے، صرف قرعہ اندازی جیتنا بائیک ملنے کی حتمی ضمانت نہیں۔",
        paragraphs: [
          "Following the computerized e-balloting of 100,000 bikes (55% female quota, 45% male quota, plus approved transgender students), the Bank of Punjab (BOP) has started sending official SMS alerts from short-code 9267.",
          "The Punjab Transport and Mass Transit Department has clarified that appearing as 'Selected' in the ballot does NOT automatically guarantee bike delivery unless you complete BOP's mandatory financing and verification steps on time.",
        ],
      },
      {
        id: "two-mandatory-verifications",
        heading: "2 Mandatory BOP Verifications Required Before Final Bike Handover",
        urduNote: "محکمہ ٹرانسپورٹ پنجاب کے مطابق بائیک کے حصول کے لیے طالب علم اور ضامن دونوں کی فزیکل اور بائیو میٹرک تصدیق لازمی ہے۔",
        bullets: [
          "1. Guarantor Biometric Verification: Your nominated financial guarantor must complete NADRA-linked biometric thumb verification through the designated BOP process/branch.",
          "2. Physical Verification (Applicant & Guarantor): BOP teams verify the physical presence, student enrollment proof, and guarantor income/CNIC records of both the student and the guarantor.",
          "3. Down Payment & Lease Agreement: Sign the interest-free financing schedule and deposit the prescribed down payment challan only through official BOP channels.",
          "4. Scam Warning: Never pay any agent or click WhatsApp links claiming instant bike delivery. Only trust bikes.punjab.gov.pk and official 9267 / BOP branch instructions.",
        ],
      },
      {
        id: "waiting-list-promotion",
        heading: "Good News for 'In Waiting List' Students & Dec 15 Batch Delivery",
        urduNote: "جو منتخب طلبہ مقررہ وقت میں ضامن کی بائیو میٹرک یا بینک تصدیق مکمل نہیں کریں گے ان کی بائیک کینسل ہو کر ویٹنگ لسٹ والے طلبہ کو منتقل ہو جائے گی۔",
        paragraphs: [
          "If a selected candidate fails to pass guarantor biometric/physical verification or misses the BOP documentation deadline, their provisional allocation is cancelled and automatically assigned to the next eligible student on the District Waiting List.",
          "Formal bike distribution is scheduled to begin around December 15, 2026 in district-wise batches. Selected students should wait for their official collection date and venue notification on their portal dashboard or SMS before traveling to any handover point.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is 9267 an official Bank of Punjab SMS number for the E-Bike Scheme?",
        answer:
          "Yes, 9267 is used by Bank of Punjab for official notifications. However, always cross-verify every instruction by logging directly into your official dashboard at bikes.punjab.gov.pk and never share OTPs or PINs with callers.",
      },
      {
        question: "Will everyone get their E-Bike on December 15, 2026?",
        answer:
          "No. December 15, 2026 marks the start of batch-wise, district-by-district distribution for students whose BOP biometric, physical verification, and loan files are 100% cleared.",
      },
      {
        question: "How does my 'In Waiting List' status change to 'Selected'?",
        answer:
          "Whenever provisionally selected applicants in your district fail BOP guarantor verification or withdraw, the system promotes waiting-list candidates in merit/ballot order.",
      },
    ],
  },
  {
    slug: "cm-punjab-ebike-balloting-result-2026-in-waiting-list-meaning",
    image: "/images/ebike-delivery-challan.jpg",
    title: "CM Punjab E-Bike Balloting Result 2026: Check by CNIC & 'In Waiting List' Meaning",
    urduTitle: "سی ایم پنجاب ای بائیک قرعہ اندازی رزلٹ 2026: شناختی کارڈ سے رزلٹ چیک کریں اور 'In Waiting List' کا مطلب جانیں",
    category: "Transport",
    excerpt:
      "CM Punjab E-Bike Balloting Result checker is live on bikes.punjab.gov.pk! Learn how to check your result by 13-digit CNIC and what 'In Waiting List' means for your bike allotment.",
    metaTitle: "E-Bike Balloting Result 2026 Check by CNIC | In Waiting List Meaning",
    metaDescription:
      "Check CM Punjab E-Bike Balloting Result 2026 by CNIC on bikes.punjab.gov.pk. Understand 'In Waiting List' status, when waiting list clears, and next BOP steps.",
    date: "December 9, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://bikes.punjab.gov.pk/",
    officialPortalLabel: "Check Balloting Result on bikes.punjab.gov.pk",
    overview: [
      { label: "Result Portal", value: "bikes.punjab.gov.pk (Balloting Result)" },
      { label: "Check Method", value: "13-Digit CNIC + 4-Digit Captcha" },
      { label: "Waiting List Meaning", value: "Eligible Reserve Pool (Upgraded if Selected Fail Verification)" },
      { label: "Distribution Start", value: "December 15, 2026 (Phase-wise)" },
    ],
    sections: [
      {
        id: "how-to-check",
        heading: "How to Check Your CM Punjab E-Bike Balloting Result by CNIC",
        urduNote: "اب آپ بغیر لاگ ان کے بھی صرف اپنا 13 ہندسوں کا شناختی کارڈ نمبر اور کیپچا درج کر کے اپنا قرعہ اندازی رزلٹ چیک کر سکتے ہیں۔",
        bullets: [
          "1. Open the official Government of Punjab portal: bikes.punjab.gov.pk.",
          "2. Go to the 'Balloting Result' section.",
          "3. Enter your 13-digit CNIC (e.g., 38403-XXXXXXX-X) and the 4-digit Captcha shown on screen.",
          "4. Click 'Check Result' to view your Division, District, and Selection or Waiting List status.",
        ],
      },
      {
        id: "waiting-list-meaning",
        heading: "What Does 'In Waiting List' Mean? Will You Still Get an E-Bike?",
        urduNote: "اگر آپ کا سٹیٹس 'In Waiting List' آ رہا ہے تو اس کا مطلب ہے کہ آپ مسترد (Reject) نہیں ہوئے بلکہ ریزرو لسٹ میں ہیں۔",
        paragraphs: [
          "Seeing 'In Waiting List — Your application is on the waiting list' means your application passed initial eligibility and was placed in the official reserve queue for your District and Bike Category.",
          "Waiting list applicants are upgraded automatically whenever initially selected students fail Bank of Punjab (BOP) guarantor/e-CIB verification, lack a valid driving/learner license, miss their biometric deadline, or cancel their allotment.",
        ],
      },
      {
        id: "what-to-do-next",
        heading: "3 Things Waiting List Applicants Should Keep Ready",
        bullets: [
          "Keep your Learner/Driving License active so you are not disqualified if your turn comes.",
          "Ensure your parent/guarantor's mobile SIM is registered on their own CNIC and e-CIB record is clean.",
          "Recheck bikes.punjab.gov.pk weekly after December 15, 2026 as district-wise verification rejections free up waiting list slots.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does 'In Waiting List' mean my E-Bike application is rejected?",
        answer: "No. It means you are in the reserve queue and can be promoted to Selected if initially selected applicants fail verification or drop out.",
      },
      {
        question: "When will the E-Bike waiting list start clearing?",
        answer: "Waiting list upgrades typically begin after initial selected candidates complete or miss their Bank of Punjab (BOP) verification and biometric deadlines around mid-to-late December 2026.",
      },
    ],
  },
  {
    slug: "pm-500000-chromebook-mifi-and-laptop-scheme-2026-guide",
    image: "/images/laptop-scheme.jpg",
    title: "PM 500,000 Free Chromebook (with MiFi) & Laptop Scheme 2026: Class 9 to University Guide",
    urduTitle: "وزیرِ اعظم 5 لاکھ مفت کروم بُک (بمع MiFi انٹرنیٹ) اور لیپ ٹاپ سکیم 2026: کلاس 9 سے یونیورسٹی طلبہ کے لیے گائیڈ",
    category: "Education",
    excerpt:
      "Latest Dec 2026 update: Federal Government's 500,000 Chromebooks with MiFi internet for Class 9+ high-achieving students alongside PM Youth Laptop Scheme Phase 4/5 via HEC.",
    metaTitle: "PM 500,000 Free Chromebook MiFi & Laptop Scheme 2026",
    metaDescription:
      "Complete guide to the PM 500,000 Chromebook with MiFi internet rollout for Grade 9+ board students and PM Youth Laptop Scheme Phase 4/5 via HEC.",
    date: "December 9, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://pmyp.gov.pk/",
    officialPortalLabel: "Open Official PM Youth Portal",
    overview: [
      { label: "School / College Rollout", value: "500,000 Chromebooks + MiFi Internet (Grade 9+)" },
      { label: "University Rollout", value: "PM Youth Laptop Phase IV/V (Core i7 via HEC)" },
      { label: "Selection Basis", value: "Purely Academic Merit (Board / CGPA)" },
      { label: "Application Fee", value: "Rs. 0 (100% Free)" },
    ],
    sections: [
      {
        id: "two-tracks",
        heading: "Chromebooks for Class 9–12 vs. Laptops for University Students",
        urduNote: "اب صرف یونیورسٹی ہی نہیں بلکہ کلاس 9 اور اس سے اوپر کے پوزیشن ہولڈر سکول و مدرسہ طلبہ کے لیے بھی 5 لاکھ کروم بُکس اور MiFi انٹرنیٹ کا پروگرام شروع کیا گیا ہے۔",
        paragraphs: [
          "Under the expanded Prime Minister's Youth Programme (PMYP), the technology drive now covers two major student groups: university students receiving high-spec laptops through HEC Phase IV/V merit lists, and high-achieving school students (Grade 9 upwards, including public boards and madaris) targeted under a massive 500,000 Chromebooks with MiFi internet rollout.",
        ],
      },
      {
        id: "how-to-check-eligibility",
        heading: "How Students Can Prepare & Verify Merit Safely",
        bullets: [
          "University Students: Maintain CGPA 2.80+ (or 70%+ in annual system) and confirm your departmental focal person has verified your HEC PMYP profile.",
          "Board / School Students (FBISE & Punjab Boards): Keep your official Matric/Class 9–10 result cards and B-Form/CNIC updated with your school principal.",
          "Never trust WhatsApp 'Free Laptop Registration' links asking for JazzCash/Easypaisa fees — official distributions only happen via pmyp.gov.pk and HEC/school focal persons.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do Grade 9 and Matric students qualify for the Chromebook + MiFi scheme?",
        answer: "Yes, the 500,000 Chromebook with MiFi initiative specifically targets high-achieving students from Grade 9 upwards alongside university laptop distributions.",
      },
    ],
  },
  {
    slug: "cm-punjab-asaan-karobar-interest-free-loan-2026-guide",
    image: "/images/apni-chhat.jpg",
    title: "CM Punjab Asaan Karobar Interest-Free Loan 2026: Eligibility, Limit & Online Apply",
    urduTitle: "وزیرِ اعلیٰ پنجاب آسان کاروبار بلاسود قرضہ سکیم 2026: اہلیت، قرض کی حد اور آن لائن اپلائی کا مکمل طریقہ",
    category: "Agriculture & Welfare",
    excerpt:
      "Complete guide to CM Punjab Asaan Karobar Finance & Card 2026: 0% markup business loans from PKR 1 Lakh to 10 Lakh+ for youth, shopkeepers, and small enterprises.",
    metaTitle: "CM Punjab Asaan Karobar Interest-Free Loan 2026 Apply Online",
    metaDescription:
      "Learn how to apply for CM Punjab Asaan Karobar Finance 2026 interest-free business loan, age limits (21-57), required documents, and official PSIC portal.",
    date: "December 8, 2026",
    readingTime: "6 min read",
    officialPortalUrl: "https://akf.punjab.gov.pk/",
    officialPortalLabel: "Open Official Asaan Karobar Portal",
    overview: [
      { label: "Loan Type", value: "0% Interest-Free Business Loan" },
      { label: "Loan Limit", value: "PKR 1 Lakh to PKR 10 Lakh+ (Tiered)" },
      { label: "Age Limit", value: "21 to 57 Years (Punjab Domicile)" },
      { label: "Repayment Tenure", value: "Up to 3 Years (Easy Monthly Installments)" },
    ],
    sections: [
      {
        id: "who-can-apply",
        heading: "Who Is Eligible for CM Punjab Asaan Karobar Finance 2026?",
        urduNote: "یہ سکیم پنجاب کے نوجوانوں، چھوٹے دکانداروں، اور نئے کاروبار شروع کرنے والوں کے لیے بغیر سود قرضہ فراہم کرتی ہے۔",
        bullets: [
          "Must be a permanent resident of Punjab with a valid CNIC and Punjab Domicile.",
          "Age between 21 and 57 years at the time of application.",
          "Clean e-CIB credit history with no active bank loan default.",
          "Must have a practical small business, shop, agriculture trade, or startup plan.",
        ],
      },
      {
        id: "required-documents",
        heading: "Documents Needed Before Applying",
        bullets: [
          "Original CNIC + Active SIM registered on your own CNIC",
          "Recent passport-size photo & business/shop address details",
          "Active Bank Account / IBAN (or Bank of Punjab verification)",
          "FBR NTN (recommended for higher loan tiers)",
        ],
      },
      {
        id: "how-to-apply-safely",
        heading: "How to Apply Without Falling for Fake Agents",
        paragraphs: [
          "Never pay any agent or middleman to submit your Asaan Karobar loan form. Only apply through the official Punjab Small Industries Corporation (PSIC) / Government of Punjab portal (akf.punjab.gov.pk) and verify any SMS strictly from official government shortcodes.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there any interest or markup on Asaan Karobar Loan 2026?",
        answer: "No. The Government of Punjab subsidizes the markup so approved applicants repay the principal amount in easy monthly installments.",
      },
      {
        question: "Can residents of Sargodha, Mianwali, Chakwal, and rural areas apply?",
        answer: "Yes, all 36 districts of Punjab including Sargodha, Mianwali, Chakwal, Gujranwala, Lahore, and Multan are eligible.",
      },
    ],
  },
  {
    slug: "punjab-hunarmand-naujawan-tevta-psdf-free-courses-2026",
    image: "/images/laptop-scheme.jpg",
    title: "Hunarmand Naujawan & TEVTA Free Skills Courses 2026: Stipend, IT & Online Admission",
    urduTitle: "ہنرمند نوجوان اور ٹیوٹا (TEVTA / PSDF) مفت کورسز 2026: ماہانہ وظیفہ، آئی ٹی اور ٹیکنیکل داخلہ گائیڈ",
    category: "Education",
    excerpt:
      "School, Matric, Inter, and unemployed youth across Punjab can learn Solar, Web Development, Freelancing, and Technical trades free with monthly stipend via TEVTA & PSDF.",
    metaTitle: "Hunarmand Naujawan TEVTA & PSDF Free Courses 2026",
    metaDescription:
      "Apply for free TEVTA, PSDF, and Hunarmand Naujawan 2026 IT and technical courses in Punjab with free certification and monthly stipend.",
    date: "December 8, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://www.tevta.gop.pk/",
    officialPortalLabel: "Open Official TEVTA Punjab Portal",
    overview: [
      { label: "Course Fee", value: "100% Free (Govt. Sponsored)" },
      { label: "Education Needed", value: "Middle / Matric / Intermediate (Course-wise)" },
      { label: "Top Trades", value: "IT, Freelancing, Solar Tech, Electrician, AutoCAD" },
      { label: "Certificate", value: "PBTE / NAVTTC Recognized" },
    ],
    sections: [
      {
        id: "top-free-courses",
        heading: "Most In-Demand Free Courses in Punjab (2026)",
        urduNote: "میٹرک، انٹر اور فارغ نوجوان ان کورسز کے ذریعے مفت ہنر اور سرٹیفکیٹ حاصل کر سکتے ہیں۔",
        bullets: [
          "IT & Digital: Web Development, Graphic Designing, E-Commerce, Digital Marketing, Freelancing.",
          "Technical & Renewable: Solar Panel Installation, Electrician, HVACR, Mobile Repairing.",
          "Women Empowerment: Fashion Designing, Beautician, Digital Skills & Tailoring.",
        ],
      },
      {
        id: "who-should-apply",
        heading: "Eligibility & How to Apply in Your District",
        bullets: [
          "Punjab Domicile with valid CNIC / B-Form (typically age 18–35).",
          "Visit your nearest Government TEVTA Institute (available in Sargodha, Mianwali, Chakwal, Gujranwala, Lahore, Rawalpindi) or apply online via tevta.gop.pk / psdf.org.pk.",
          "Carry original educational certificates (Matric/Inter result card) and 2 passport photos.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do TEVTA / PSDF Hunarmand courses offer a monthly stipend?",
        answer: "Selected PSDF and Punjab Skills programs provide a monthly travel/training stipend alongside free toolkit or certification depending on the batch.",
      },
    ],
  },
  {
    slug: "punjab-boards-universities-honhaar-laptop-merit-directory-2026",
    image: "/images/honhaar-merit-scrutiny.jpg",
    title: "All Punjab Boards (BISE, FBISE) & Universities Honhaar / Laptop Merit Guide 2026",
    urduTitle: "پنجاب بورڈز (سرگودھا، لاہور، راولپنڈی، گوجرانوالہ، فیڈرل) اور یونیورسٹیز ہونہار و لیپ ٹاپ میرٹ گائیڈ",
    category: "Education",
    excerpt:
      "Essential guide for BISE Sargodha, Lahore, Rawalpindi, Gujranwala, Chakwal, Mianwali, and Federal Board (FBISE) students preparing for Honhaar Scholarship & PM Laptop merit.",
    metaTitle: "Punjab Boards BISE, FBISE & Universities Merit Guide 2026",
    metaDescription:
      "Check how BISE Sargodha, Lahore, Rawalpindi, Gujranwala, and Federal Board marks convert into Honhaar Scholarship and PM Laptop 2026 merit.",
    date: "December 8, 2026",
    readingTime: "6 min read",
    officialPortalUrl: "https://honhaarscholarship.punjabhec.gov.pk/",
    officialPortalLabel: "Open Official Honhaar Portal",
    overview: [
      { label: "Covered Boards", value: "FBISE, BISE Sargodha, Lahore, RWP, GRW, Multan" },
      { label: "Honhaar Formula", value: "30% Matric + 70% Intermediate" },
      { label: "PM Laptop Criteria", value: "CGPA >= 2.80 (or 70%+ Annual System)" },
      { label: "Domicile Rule", value: "Punjab Domicile (or Federal Quota as notified)" },
    ],
    sections: [
      {
        id: "board-to-uni",
        heading: "How Your Board Marks Decide Your University Scholarship",
        urduNote: "چاہے آپ کا بورڈ سرگودھا ہو، لاہور، راولپنڈی، گوجرانوالہ یا فیڈرل بورڈ، یونیورسٹی میں ہونہار میرٹ میٹرک 30٪ اور انٹر 70٪ سے بنتا ہے۔",
        paragraphs: [
          "Students from BISE Sargodha (covering Sargodha, Khushab, Mianwali, Bhakkar), BISE Rawalpindi (covering Rawalpindi, Chakwal, Attock, Jhelum), BISE Lahore, BISE Gujranwala, and Federal Board (FBISE) all compete using the standardized 30% Matric + 70% Intermediate formula for 1st/2nd semester Honhaar Scholarship.",
          "Make sure your entered marks on the portal match your official Board Result Card / Equivalence Certificate (for O/A Levels or FBISE) down to the exact digit, otherwise university scrutiny marks an objection.",
        ],
      },
      {
        id: "avoid-verification-delay",
        heading: "5 Things Every Board & University Student Should Keep Ready",
        bullets: [
          "Original Matric & Inter Result Cards (attested copies for focal person scrutiny).",
          "Valid Punjab Domicile (B-Form/CNIC alone is not enough for final award).",
          "University Paid Fee Voucher & Student ID Card.",
          "Rs 50/100 Punjab E-Stamp Income Affidavit with exact PHEC wording.",
          "Use our free Honhaar Merit Calculator & Affidavit Generator on Honhaar Ebikes.com before visiting your Focal Person.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are Federal Board (FBISE) students with Punjab Domicile eligible for Honhaar Scholarship?",
        answer: "Yes, if you hold a Punjab Domicile and are enrolled in an eligible public or selected private university, FBISE Matric/Inter marks are fully accepted.",
      },
    ],
  },
  {
    slug: "cm-punjab-ebike-bank-status-pending-bop-solution-2026",
    image: "/images/ebike-bop-status.jpg",
    title: "CM Punjab E-Bike Bank Status Pending in BOP? Complete Clearance Guide (2026)",
    urduTitle: "ای بائیک سکیم میں بینک سٹیٹس پینڈنگ (Pending) کیوں آتا ہے؟ بینک آف پنجاب کی تصدیق کا مکمل طریقہ",
    category: "Transport",
    excerpt:
      "Seeing 'Student Bonafide: Verified' and 'License: Verified' but 'Bank Status: Pending' on bikes.punjab.gov.pk? Learn exact BOP verification rules and how to clear it fast.",
    metaTitle: "E-Bike Bank Status Pending in BOP Solution (2026)",
    metaDescription:
      "Seeing 'Bank Status: Pending' on bikes.punjab.gov.pk? Learn exact Bank of Punjab (BOP) guarantor SIM, income proof, and biometric clearance steps.",
    date: "December 7, 2026",
    readingTime: "6 min read",
    officialPortalUrl: "https://bikes.punjab.gov.pk/",
    officialPortalLabel: "Check Status on bikes.punjab.gov.pk",
    overview: [
      { label: "Stage", value: "Bank of Punjab (BOP) Credit & Guarantor Check" },
      { label: "Prerequisite", value: "License Verified & Student Bonafide Verified" },
      { label: "Min. Guarantor Income", value: "PKR 40,000 / month (Verifiable)" },
      { label: "Key Requirement", value: "Guarantor SIM must be on Guarantor's CNIC" },
    ],
    sections: [
      {
        id: "why-pending",
        heading: "Why Does 'Bank Status: Pending' Appear After Bonafide Verification?",
        urduNote: "یونیورسٹی اور لائسنس ویریفائی ہونے کے بعد آپ کی درخواست بینک آف پنجاب (BOP) کے پاس جاتی ہے جہاں ضامن کی تصدیق ہوتی ہے۔",
        paragraphs: [
          "Once your university confirms your enrollment (Student Bonafide: Verified) and DLIMS verifies your driving/learner permit (License Verification: Verified), your application moves to the Bank of Punjab (BOP) financing queue.",
          "While BOP verifies your guarantor's CNIC, e-CIB credit history, bank statement, and SIM ownership, the portal displays 'Bank Status: Pending'. This usually takes 7 to 18 working days depending on district volume.",
        ],
      },
      {
        id: "common-blockers",
        heading: "4 Common Reasons Bank Status Gets Delayed or Rejected",
        bullets: [
          "Guarantor Mobile SIM Mismatch: The mobile number entered for the guarantor is not registered against the guarantor's own CNIC.",
          "Missing / Unclear Bank Statement: BOP requires a recent 6-month bank statement or verifiable salary slip showing at least PKR 40,000 monthly income.",
          "Missed Verification Call: BOP verification officers often call the guarantor's registered number — missing multiple calls delays approval.",
          "Existing Default in e-CIB: Any unpaid loan default under the guarantor's CNIC blocks interest-free bike financing.",
        ],
      },
      {
        id: "how-to-fix",
        heading: "Action Plan: What You Should Do Today",
        bullets: [
          "Confirm with your parent/guarantor that their mobile SIM is biometrically registered on their own CNIC.",
          "Keep original CNIC, recent 6-month bank statement, and salary slip/income proof ready for BOP branch visit.",
          "Check bikes.punjab.gov.pk once every 48 hours and watch for official SMS alerts from BOP.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does Bank Status Pending take to clear in BOP?",
        answer: "Typically 7 to 18 working days after Student Bonafide and License Verification turn green on bikes.punjab.gov.pk.",
      },
      {
        question: "Can I change my guarantor SIM if it was registered on someone else's CNIC?",
        answer: "If portal edit is locked, contact official support at support@bikes.punjab.gov.pk or visit the designated Bank of Punjab branch with your Application Number.",
      },
    ],
  },
  {
    slug: "ebike-phase-3-bop-challan-biometric-and-delivery-schedule",
    image: "/images/ebike-delivery-challan.jpg",
    title: "E-Bike Phase 3 BOP Challan, Biometric Verification & Delivery Schedule (Dec 2026)",
    urduTitle: "ای بائیک فیز 3: بینک آف پنجاب چالان فارم، بائیو میٹرک تصدیق اور بائیک ڈلیوری شیڈول (دسمبر 2026)",
    category: "Transport",
    excerpt:
      "Step-by-step guide on what happens after Bank Status is Approved: downloading the BOP challan, NADRA biometric verification, insurance/registration, and bike handover.",
    metaTitle: "E-Bike Phase 3 BOP Challan, Biometric & Delivery 2026",
    metaDescription:
      "Selected in CM Punjab E-Bike Phase 3? Complete guide for BOP challan payment, NADRA biometric verification, guarantor signing, and Dec 2026 delivery.",
    date: "December 7, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://bikes.punjab.gov.pk/",
    officialPortalLabel: "Open bikes.punjab.gov.pk",
    overview: [
      { label: "Distribution Start", value: "December 15, 2026 (Phase-wise)" },
      { label: "Monthly Installment", value: "PKR 3,028/month (Electric 36-mo)" },
      { label: "Markup / Interest", value: "0% Interest-Free" },
      { label: "Next Step After Bank OK", value: "Biometric & BOP Branch Agreement" },
    ],
    sections: [
      {
        id: "after-bank-approval",
        heading: "4 Steps After Your Bank Status Turns Verified",
        urduNote: "بینک سٹیٹس منظور ہونے کے بعد بائیک حاصل کرنے کے 4 لازمی مراحل یہ ہیں۔",
        bullets: [
          "1. Download Provisional Offer & Visit Assigned BOP Branch: Once approved, your portal displays your assigned Bank of Punjab branch.",
          "2. Student & Guarantor Biometric Verification: Both the student and guarantor must complete NADRA biometric thumb verification at the BOP branch.",
          "3. Sign Financing Agreement & Pay Processing/Registration Charges: Complete the zero-markup installment agreement and excise registration slip.",
          "4. Delivery Slip & Dealer Handover: Collect your bike allotment slip and pick up your Pink/Black Electric Scooty or Petrol Bike from the authorized dealer/campus camp.",
        ],
      },
      {
        id: "required-originals",
        heading: "Original Documents to Carry to the BOP Branch",
        bullets: [
          "Original Student CNIC + 2 photocopies",
          "Original Guarantor CNIC + 2 photocopies",
          "Original Valid Driving License / Learner Permit",
          "Student University ID Card & Bonafide Certificate",
          "Guarantor's stamped 6-month Bank Statement & Income Proof",
        ],
      },
    ],
    faqs: [
      {
        question: "Do both student and guarantor need to visit the Bank of Punjab branch?",
        answer: "Yes, both the applicant student and the guarantor must visit the assigned BOP branch together for biometric verification and agreement signing.",
      },
    ],
  },
  {
    slug: "honhaar-scholarship-merit-list-and-scrutiny-objection-fix",
    image: "/images/honhaar-merit-scrutiny.jpg",
    title: "Honhaar Scholarship 2026 Merit List Check & Scrutiny Objection Fix Guide",
    urduTitle: "ہونہار سکالرشپ 2026: یونیورسٹی میرٹ لسٹ اور سکروٹنی اعتراض (Objection) دور کرنے کا طریقہ",
    category: "Education",
    excerpt:
      "How universities verify Honhaar Scholarship applications, how to check your merit standing, and how to fix 'Document Objection' or 'Affidavit Mismatch' before deadline.",
    metaTitle: "Honhaar Scholarship 2026 Merit List & Scrutiny Objection Fix Guide",
    metaDescription:
      "Check Honhaar Scholarship 2026 university scrutiny status, fix E-Stamp income affidavit objections, and understand 30% Matric + 70% Inter merit ranking.",
    date: "December 7, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://honhaarscholarship.punjabhec.gov.pk/",
    officialPortalLabel: "Open Official Honhaar Portal",
    overview: [
      { label: "Coverage", value: "100% Tuition Fee Waiver" },
      { label: "Public Sector Income Cap", value: "Below PKR 350,000 / month" },
      { label: "Private/Federal Cap", value: "Below PKR 500,000 / month" },
      { label: "Scrutiny Authority", value: "University Financial Aid / Focal Person" },
    ],
    sections: [
      {
        id: "scrutiny-process",
        heading: "How University Scrutiny Works for Honhaar 2026",
        urduNote: "آن لائن اپلائی کے بعد آپ کی یونیورسٹی کا فوکل پرسن آپ کے نمبر، ڈومیسائل اور ای سٹامپ حلف نامہ چیک کرتا ہے۔",
        paragraphs: [
          "After submitting your application on honhaarscholarship.punjabhec.gov.pk, your university's Financial Aid Office (Focal Person) cross-checks your Matric/Inter marks, Punjab Domicile, current CGPA, and Rs. 50/100 E-Stamp Affidavit against university admission records.",
          "If any scan is blurry or the affidavit text is incomplete, the university marks an 'Objection' on your student dashboard rather than rejecting you outright — giving you a short window to re-upload.",
        ],
      },
      {
        id: "fix-objections",
        heading: "Most Common Scrutiny Objections & Instant Fixes",
        bullets: [
          "Wrong Income Affidavit Format: Re-generate using the official PHEC wording on a Rs. 50/100 Punjab E-Stamp paper with 2 witnesses and Oath Commissioner stamp.",
          "Marks Mismatch: Ensure your entered Matric and Intermediate obtained/total marks match your BISE result card exactly.",
          "Missing Fee Challan / Enrollment Proof: Upload your latest paid semester fee voucher or university bonafide letter.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where do I check if my university has verified my Honhaar application?",
        answer: "Log in to honhaarscholarship.punjabhec.gov.pk and check your Application Status tab, or contact your university's Student Financial Aid Office.",
      },
    ],
  },
  {
    slug: "honhaar-scholarship-affidavit-and-merit-formula-guide",
    image: "/images/honhaar-scholarship.jpg",
    title: "Honhaar Scholarship 2026: How 30% Matric + 70% Inter Merit & E-Stamp Affidavit Work",
    urduTitle: "ہونہار سکالرشپ 2026: میٹرک 30٪ اور انٹر 70٪ میرٹ فارمولا اور ای سٹامپ حلف نامہ کی مکمل تفصیل",
    category: "Education",
    excerpt:
      "Understand the exact PHEC merit formula, E-Stamp Rs 50/100 affidavit rules, and how to avoid rejection during university scrutiny.",
    metaTitle: "Honhaar Scholarship Affidavit Sample & Merit Formula 2026",
    metaDescription:
      "Get the exact PHEC Rs 50/100 E-Stamp income affidavit wording and 30% Matric + 70% Inter Honhaar Scholarship 2026 merit formula to avoid scrutiny rejection.",
    date: "December 2, 2026",
    readingTime: "6 min read",
    officialPortalUrl: "https://honhaarscholarship.punjabhec.gov.pk/",
    officialPortalLabel: "Open Official Honhaar Portal",
    overview: [
      { label: "Topic", value: "Honhaar Merit Formula & Affidavit" },
      { label: "Merit Formula", value: "30% Matric + 70% Intermediate" },
      { label: "Income Ceiling", value: "Rs 350,000 (Public) / Rs 500,000 (Private)" },
      { label: "Affidavit Type", value: "E-Stamp Paper (Rs 50 or Rs 100)" },
    ],
    sections: [
      {
        id: "merit-formula",
        heading: "How the Honhaar Merit Score Is Calculated",
        urduNote: "ہونہار سکالرشپ کا میرٹ کیسے بنتا ہے؟",
        paragraphs: [
          "Many 1st-semester applicants assume that only their FSc or ICS marks decide their selection. In reality, the Punjab Higher Education Commission (PHEC) uses a weighted merit formula: 30% weightage is given to your Matriculation (SSC) percentage, and 70% weightage is given to your Intermediate (HSSC) percentage.",
          "For example, if a student scored 90% in Matric and 80% in FSc, their weighted score is (90 × 0.30) + (80 × 0.70) = 27 + 56 = 83.00%. This ensures consistent academic performers across Punjab universities, medical colleges, and HED colleges are rewarded fairly.",
        ],
      },
      {
        id: "affidavit-rules",
        heading: "Preparing the E-Stamp Income Affidavit Without Mistakes",
        urduNote: "آمدنی کا ای سٹامپ حلف نامہ بنوانے کا صحیح طریقہ",
        paragraphs: [
          "During university focal-person verification, the most common reason for application hold is an improper income affidavit. Always download the official Sample Affidavit inside your Honhaar portal account and print it on a valid Punjab E-Stamp paper (Rs 50 or Rs 100).",
        ],
        bullets: [
          "Mention your father/guardian's exact monthly income from all sources (must be below Rs 350,000 for public universities).",
          "Get the affidavit signed by your parent/guardian and attested by a registered Oath Commissioner.",
          "Scan the entire E-Stamp barcode and text clearly in PDF/JPG before uploading.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use a plain white paper instead of an E-Stamp paper?",
        answer: "No, an E-Stamp paper is mandatory as required by PHEC verification guidelines.",
      },
      {
        question: "Does 2nd semester onward also use Matric/FSc weightage?",
        answer: "No, 2nd semester onward students are evaluated on their latest university GPA/CGPA or annual exam percentage.",
      },
    ],
  },
  {
    slug: "cm-punjab-ebike-phase-3-december-distribution-and-juvenile-license",
    image: "/images/ebike-scooty.jpg",
    title: "CM Punjab E-Bike Scheme Phase 3: December 2026 Delivery, BOP Financing & Juvenile License",
    urduTitle: "سی ایم پنجاب ای بائیک سکیم فیز 3: دسمبر 2026 تقسیم، بینک آف پنجاب قسط اور جووینائل لائسنس",
    category: "Transport",
    excerpt:
      "Everything students need to know about the Rs 199,000 electric scooty, Rs 90,000 GoPb subsidy, Rs 3,028 monthly plan, and 16+ juvenile permit.",
    metaTitle: "E-Bike Phase 3 Dec 2026 Delivery & Juvenile License",
    metaDescription:
      "CM Punjab E-Bike Phase 3 December 2026 update: Rs 199,000 scooty price, Rs 90,000 subsidy, Rs 3,028 monthly plan, and 16+ juvenile driving permit.",
    date: "December 2, 2026",
    readingTime: "6 min read",
    officialPortalUrl: "https://bikes.punjab.gov.pk/",
    officialPortalLabel: "Visit Official E-Bike Portal",
    overview: [
      { label: "Scheme", value: "CM Punjab Green Initiative E-Bikes" },
      { label: "Scooty Price", value: "PKR 199,000/-" },
      { label: "GoPb Subsidy", value: "Rs 90,000 Capital Subsidy" },
      { label: "Financing", value: "3 Years (0% Interest, No Down Payment)" },
    ],
    sections: [
      {
        id: "financing-breakdown",
        heading: "How the Rs 3,028 Monthly Installment Works",
        urduNote: "ای بائیک کی ماہانہ قسط اور سرکاری سبسڈی کی تفصیل",
        paragraphs: [
          "Under the Chief Minister Youth Initiative, the base price of the 72V 30Ah electric scooty is PKR 199,000. The Government of Punjab contributes Rs 90,000 as a direct capital subsidy, reducing the payable amount to Rs 109,000.",
          "With 0% interest and zero down payment over 36 months (3 years) through Bank of Punjab, the monthly installment comes to approximately Rs 3,028. Furthermore, registration, insurance, token tax, helmet, and safety rods are covered by GoPb.",
        ],
      },
      {
        id: "juvenile-license",
        heading: "How 16-Year-Old Students Can Get a Juvenile Driving Permit",
        urduNote: "16 سال کے طلبہ جووینائل ڈرائیونگ پرمٹ کیسے بنوائیں؟",
        paragraphs: [
          "Many college students aged 16 or 17 hesitate to apply because they do not yet hold a CNIC. Punjab Traffic Police issues a Juvenile Driving Permit specifically for applicants aged 16+.",
        ],
        bullets: [
          "Visit your district Traffic Police Khidmat Markaz with your original B-Form / CRC.",
          "Bring a parent/guardian CNIC and signed consent form.",
          "Complete the basic road-sign test and receive your Juvenile Permit to qualify on bikes.punjab.gov.pk.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the minimum monthly income required for the guarantor?",
        answer: "The guarantor (parent/guardian) must have a verifiable monthly income of at least PKR 40,000 with a recent bank statement.",
      },
      {
        question: "Are students in federally chartered universities eligible for E-Bike?",
        answer: "No, as per official portal rules, students enrolled in federally chartered institutes and their campuses are not eligible.",
      },
    ],
  },
  {
    slug: "punjab-rashan-card-nigehban-program-2026-pser-guide",
    image: "/images/bisp-8171.jpg",
    title: "Punjab Rashan Card & Nigehban Program 2026 – PSER Registration & Monthly Subsidy Guide",
    urduTitle: "پنجاب راشن کارڈ اور نگہبان پروگرام 2026: PSER رجسٹریشن اور ماہانہ سبسڈی کی مکمل تفصیل",
    category: "Agriculture & Welfare",
    excerpt:
      "Step-by-step guide to Punjab Socio-Economic Registry (PSER) survey, eligibility for Rashan Card subsidies, and how to verify your household record.",
    metaTitle: "Punjab Rashan Card 2026 PSER Registration & Eligibility Guide",
    metaDescription:
      "Learn how to register for Punjab Rashan Card 2026 via PSER (pser.punjab.gov.pk), eligibility criteria, required documents, and monthly flour/grocery subsidy.",
    date: "December 2, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://pser.punjab.gov.pk/",
    officialPortalLabel: "Visit Official PSER Punjab Portal",
    overview: [
      { label: "Programme", value: "Punjab Rashan Card / Nigehban Relief" },
      { label: "Registry Portal", value: "pser.punjab.gov.pk" },
      { label: "Eligibility Basis", value: "Punjab Socio-Economic Registry (PSER)" },
      { label: "Target Group", value: "Low-Income & Daily-Wage Families" },
    ],
    sections: [
      {
        id: "what-is-pser",
        heading: "Why PSER Registration Is Mandatory for Punjab Rashan Card",
        urduNote: "پنجاب راشن کارڈ کے لیے PSER سروے کیوں ضروری ہے؟",
        paragraphs: [
          "The Government of Punjab consolidated its food and welfare relief initiatives—including the Nigehban Ramazan Package and Punjab Rashan Card—under the Punjab Socio-Economic Registry (PSER). Instead of standing in long queues, deserving households are verified digitally through PSER.",
          "Once your household data is verified in PSER, your family becomes eligible for subsidized flour, pulses, cooking oil, and utility relief at registered Punjab utility outlets and kiryana partners.",
        ],
      },
      {
        id: "how-to-register-pser",
        heading: "How to Complete Your PSER Survey Online or at Union Council",
        bullets: [
          "Visit pser.punjab.gov.pk and create an account using your CNIC and registered mobile number.",
          "Enter complete family member details, monthly income, employment status, and electricity/gas meter reference numbers.",
          "If you do not have internet access, visit your nearest Union Council / Municipal Committee PSER registration desk free of charge.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there any fee for PSER Rashan Card registration?",
        answer: "No, PSER registration both online and at Union Council desks is 100% free.",
      },
      {
        question: "Can BISP 8171 beneficiaries also register in PSER?",
        answer: "Yes, registering in PSER ensures your household is included in Punjab-specific relief programs.",
      },
    ],
  },
  {
    slug: "apni-chhat-apna-ghar-pmt-score-and-installment-plan",
    image: "/images/apni-chhat.jpg",
    title: "Apni Chhat Apna Ghar Phase 2: PMT Score Check, 5 Marla Plot Rules & Loan Repayment",
    urduTitle: "اپنی چھت اپنا گھر فیز 2: PMT سکور، 5 مرلہ پلاٹ کی شرائط اور ماہانہ قسط کا حساب",
    category: "Housing",
    excerpt:
      "Detailed breakdown of the Rs 15 Lakh interest-free housing loan, PMT poverty score threshold, and district-wise quota in Punjab.",
    metaTitle: "Apni Chhat Apna Ghar Phase 2 PMT Score & Loan Repayment Guide",
    metaDescription:
      "Understand Apni Chhat Apna Ghar Phase 2 PMT score requirements, 5 Marla urban / 10 Marla rural plot rules, and 7-9 year Rs 14,000 monthly repayment.",
    date: "December 2, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://acag.punjab.gov.pk/",
    officialPortalLabel: "Check ACAG Official Portal",
    overview: [
      { label: "Scheme", value: "Apni Chhat Apna Ghar Phase 2" },
      { label: "Loan Limit", value: "Rs 1,500,000 (Interest-Free)" },
      { label: "Plot Limit", value: "5 Marla Urban / 10 Marla Rural" },
      { label: "Portal", value: "acag.punjab.gov.pk" },
    ],
    sections: [
      {
        id: "pmt-and-plot",
        heading: "Understanding PMT Score & Land Ownership Verification",
        urduNote: "PMT سکور اور زمین کی ملکیت کی تصدیق کیسے ہوتی ہے؟",
        paragraphs: [
          "To ensure the Rs 15 Lakh interest-free loan reaches genuinely deserving families, PHATA cross-checks two records: your household's Proxy Means Test (PMT) score from NSER/PSER and your plot's computerized Fard or Registry.",
          "Applicants must own up to 5 Marla in urban areas or up to 10 Marla in rural Punjab on the date of application, with no active bank loan defaults.",
        ],
      },
      {
        id: "disbursement",
        heading: "How the Rs 15 Lakh Loan Is Released in Tranches",
        bullets: [
          "Tranche 1 is released after plot verification and foundation/DPC inspection.",
          "Tranche 2 is released when walls reach lintel/roof level.",
          "Monthly repayment (~Rs 14,000) begins after a 3-month construction grace period.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a woman apply as head of household in Apni Chhat Apna Ghar?",
        answer: "Yes, if she is listed as the head of her nuclear family in NADRA records and owns the plot.",
      },
    ],
  },
  {
    slug: "pm-youth-laptop-scheme-specs-and-cgpa-calculation",
    image: "/images/laptop-scheme.jpg",
    title: "PM Youth Laptop Scheme 2026: Expected Laptop Specs, CGPA Criteria & Focal Person Verification",
    urduTitle: "وزیراعظم یوتھ لیپ ٹاپ سکیم 2026: لیپ ٹاپ سپیسیفیکیشنز، CGPA معیار اور تصدیق",
    category: "Education",
    excerpt:
      "Prepare for the upcoming PM Laptop Scheme cycle: learn how HEC calculates merit, what documents your university Focal Person checks, and expected specs.",
    metaTitle: "PM Youth Laptop Scheme 2026 Specs & CGPA Merit Guide",
    metaDescription:
      "Complete guide on PM Youth Laptop Scheme merit calculation, minimum CGPA requirements for BS/MS/PhD students, and Focal Person verification.",
    date: "December 2, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://laptop.pmyp.gov.pk/",
    officialPortalLabel: "Visit PMYP Laptop Portal",
    overview: [
      { label: "Programme", value: "PM Youth Laptop Scheme (HEC)" },
      { label: "Eligible Degrees", value: "BS (4/5 Yr), MS/MPhil, PhD" },
      { label: "Minimum Merit", value: "2.80+ CGPA / 70%+ Marks" },
      { label: "Portal", value: "laptop.pmyp.gov.pk" },
    ],
    sections: [
      {
        id: "focal-person",
        heading: "Role of Your University Focal Person",
        paragraphs: [
          "Even if you submit your online form on laptop.pmyp.gov.pk with high grades, your application remains 'Pending Verification' until your university's designated Focal Person confirms your active enrollment and CGPA.",
          "Always verify that your department's student record matches your CNIC and university registration number before the portal closes.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do 1st semester BS students apply with Matric/Inter marks?",
        answer: "Yes, 1st semester students without a university GPA are ranked using their Intermediate percentage.",
      },
    ],
  },
  {
    slug: "kisan-card-and-green-tractor-scheme-punjab-2026",
    image: "/images/kisan-tractor.jpg",
    title: "Maryam Nawaz Kisan Card & Green Tractor Scheme 2026: Rs 10 Lakh Subsidy & Seed Loans",
    urduTitle: "مریم نواز کسان کارڈ اور گرین ٹریکٹر سکیم 2026: 10 لاکھ سبسڈی اور بلاسود زرعی قرضہ",
    category: "Agriculture & Welfare",
    excerpt:
      "How Punjab farmers can use the Kisan Card for interest-free fertilizer/seed loans and apply for the Rs 10 Lakh Green Tractor subsidy.",
    metaTitle: "Kisan Card & Green Tractor Scheme Punjab 2026 Guide",
    metaDescription:
      "Learn how Punjab farmers qualify for Maryam Nawaz Kisan Card interest-free agricultural loans and Rs 10 Lakh CM Punjab Green Tractor subsidy.",
    date: "December 2, 2026",
    readingTime: "5 min read",
    officialPortalUrl: "https://gts.punjab.gov.pk/",
    officialPortalLabel: "Visit Green Tractor Portal",
    overview: [
      { label: "Schemes", value: "Kisan Card + Green Tractor" },
      { label: "Tractor Subsidy", value: "Rs 1,000,000 per Tractor" },
      { label: "Kisan Card Loan", value: "Up to Rs 150,000 Interest-Free" },
      { label: "Land Limit", value: "1 to 50 Acres (PLRA Verified)" },
    ],
    sections: [
      {
        id: "kisan-card-benefits",
        heading: "How Kisan Card Helps Small Farmers Before Harvest",
        paragraphs: [
          "Registered Punjab farmers owning 1 to 12.5 acres can obtain an interest-free loan of up to Rs 30,000 per acre (up to Rs 150,000 per crop season) via the Kisan Card to buy certified seeds, DAP, urea, and pesticides at controlled rates.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I register for the Punjab Kisan Card?",
        answer: "Send PKC <space> CNIC number to 8070 from your registered SIM or visit your local Agriculture Extension office.",
      },
    ],
  },
  {
    slug: "punjab-himmat-card-and-bewa-sahara-card-2026",
    image: "/images/bisp-8171.jpg",
    title: "CM Punjab Himmat Card & Bewa Sahara Card 2026: Quarterly Stipend & Verification Guide",
    urduTitle: "سی ایم پنجاب ہمت کارڈ اور بیوہ سہارا کارڈ 2026: سہ ماہی وظیفہ اور رجسٹریشن کا طریقہ",
    category: "Agriculture & Welfare",
    excerpt:
      "Eligibility criteria, Social Welfare Department verification, and ATM cash withdrawal process for differently-abled persons under Himmat Card.",
    metaTitle: "CM Punjab Himmat Card 2026 Eligibility & Quarterly Stipend Guide",
    metaDescription:
      "Complete guide for CM Punjab Himmat Card 2026: Rs 10,500 quarterly stipend for persons with disabilities, DPMIS registration, and Bank of Punjab ATM card.",
    date: "December 2, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://dpmis.punjab.gov.pk/",
    officialPortalLabel: "Visit Official DPMIS Punjab Portal",
    overview: [
      { label: "Scheme", value: "CM Punjab Himmat Card" },
      { label: "Department", value: "Social Welfare & Bait-ul-Maal Punjab" },
      { label: "Stipend", value: "Rs 10,500 Quarterly via BOP ATM" },
      { label: "Portal", value: "dpmis.punjab.gov.pk" },
    ],
    sections: [
      {
        id: "eligibility",
        heading: "Who Qualifies for the Himmat Card?",
        paragraphs: [
          "Differently-abled citizens certified as unable to work by the District Assessment Board (and holding a Special CNIC with disability logo) receive Rs 10,500 every quarter directly through Bank of Punjab ATM cards.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where should I register if my disability certificate is not in DPMIS?",
        answer: "Visit your district Social Welfare & Bait-ul-Maal office with your Special CNIC and medical board certificate.",
      },
    ],
  },
  {
    slug: "cm-punjab-dhee-rani-programme-2026-guide",
    image: "/images/apni-chhat.jpg",
    title: "CM Punjab Dhee Rani Programme 2026: Rs 100,000 Salami Grant & Online Apply Guide",
    urduTitle: "وزیر اعلیٰ پنجاب دھی رانی پروگرام 2026: ایک لاکھ روپے سلامی اور آن لائن اپلائی کا طریقہ",
    category: "Agriculture & Welfare",
    excerpt:
      "How deserving families in Punjab can apply for the CM Punjab Mass Marriage (Dhee Rani) Programme for Rs 100,000 salami and household essentials.",
    metaTitle: "CM Punjab Dhee Rani Programme 2026 Online Apply & Eligibility",
    metaDescription:
      "CM Punjab Dhee Rani Programme 2026 guide: Rs 100,000 wedding salami via ATM card, collective marriage support, and official cmp.punjab.gov.pk apply steps.",
    date: "December 2, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://cmp.punjab.gov.pk/",
    officialPortalLabel: "Visit Official Dhee Rani Portal",
    overview: [
      { label: "Programme", value: "CM Punjab Dhee Rani Programme" },
      { label: "Financial Gift", value: "Rs 100,000 Salami + Essentials" },
      { label: "Age Limit (Bride)", value: "18 to 40 Years" },
      { label: "Portal", value: "cmp.punjab.gov.pk" },
    ],
    sections: [
      {
        id: "eligibility",
        heading: "Eligibility & Required Documents for Dhee Rani Programme",
        bullets: [
          "Bride must be aged 18 to 40 years and hold a valid Punjab domicile/CNIC.",
          "Priority is given to orphaned, differently-abled, or extremely low-income families.",
          "Apply online at cmp.punjab.gov.pk or call helpline 1312.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the official helpline for Dhee Rani Programme?",
        answer: "You can call the Social Welfare helpline at 1312 for verified assistance.",
      },
    ],
  },
  {
    slug: "how-to-spot-fake-sarkari-scheme-websites-in-pakistan",
    image: "/images/honhaar-scholarship.jpg",
    title: "How Pakistani Students Can Spot Fake Scholarship & E-Bike Websites (Safety Guide 2026)",
    urduTitle: "جعلی سرکاری سکیم ویب سائٹس اور فراڈ سے بچنے کا طریقہ (طلبہ کے لیے حفاظتی گائیڈ)",
    category: "Education",
    excerpt:
      "Protect your CNIC, bank account, and portal passwords from WhatsApp scams. Always verify official .gov.pk domains before entering personal data.",
    metaTitle: "How to Spot Fake Sarkari Scheme Websites in Pakistan",
    metaDescription:
      "Safety checklist for Pakistani students: how to identify fake Honhaar Scholarship, E-Bike, and BISP 8171 scams and verify official .gov.pk domains.",
    date: "December 2, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://punjab.gov.pk/",
    officialPortalLabel: "Visit Official Punjab Portal",
    overview: [
      { label: "Rule #1", value: "Only enter CNIC/Password on .gov.pk" },
      { label: "Rule #2", value: "Official schemes never charge JazzCash/EasyPaisa fees" },
      { label: "Rule #3", value: "Ignore WhatsApp links promising instant approval" },
    ],
    sections: [
      {
        id: "red-flags",
        heading: "5 Red Flags of a Fake Government Scheme Website",
        bullets: [
          "Asking for registration fees via JazzCash, EasyPaisa, or personal bank accounts.",
          "Asking for your Honhaar or E-Bike portal password on a non-.gov.pk domain.",
          "Promising '100% guaranteed approval' without merit or balloting.",
          "Suspicious URLs like .blogspot, .xyz, or misspelled government names.",
          "Sending fake SMS from personal 11-digit mobile numbers instead of 8171 or 8070.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Honhaar Ebikes.com store my CNIC or password?",
        answer: "Never. Honhaar Ebikes.com is strictly an informational guide and always redirects you to official .gov.pk portals.",
      },
    ],
  },
  {
    slug: "honhaar-scholarship-2nd-semester-renewal-and-cgpa-policy-2026",
    image: "/images/honhaar-scholarship.jpg",
    title: "Honhaar Scholarship 2nd Semester & Renewal CGPA Policy (2026 Guide)",
    urduTitle: "ہونہار سکالرشپ دوسرے سمسٹر اور رینیوول سی جی پی اے پالیسی 2026",
    category: "Education",
    excerpt:
      "Learn how CM Punjab Honhaar Scholarship renewal works across semesters, minimum CGPA/attendance rules, and university focal person verification.",
    metaTitle: "Honhaar Scholarship 2nd Semester & Renewal Policy 2026",
    metaDescription:
      "Check CM Punjab Honhaar Scholarship 2nd semester eligibility, renewal CGPA requirements, and PHEC university verification rules on honhaarscholarship.punjabhec.gov.pk.",
    date: "December 12, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://honhaarscholarship.punjabhec.gov.pk/",
    officialPortalLabel: "Check Renewal on Official Honhaar Portal",
    overview: [
      { label: "Portal", value: "honhaarscholarship.punjabhec.gov.pk" },
      { label: "Coverage", value: "100% Tuition Fee (Per Eligible Semester)" },
      { label: "Verification", value: "University Focal Person & PHEC" },
    ],
    sections: [
      {
        id: "renewal-rules",
        heading: "How Honhaar Scholarship Renewal Works Across Semesters",
        paragraphs: [
          "Awardees must maintain satisfactory academic standing, regular enrollment, and minimum attendance as verified by their university's Honhaar Focal Person each academic year/semester.",
          "If a student freezes a semester, transfers without PHEC approval, or fails to meet their university's minimum progression CGPA, disbursement may be paused.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to re-apply every semester for Honhaar Scholarship?",
        answer: "No, existing awardees do not submit a fresh application; your university focal person verifies your ongoing enrollment and academic standing on the PHEC portal.",
      },
    ],
  },
  {
    slug: "bisp-8171-dynamic-survey-and-portal-error-codes-2026",
    image: "/images/bisp-8171.jpg",
    title: "BISP 8171 Dynamic Survey & Portal Error Codes Fix Guide (2026)",
    urduTitle: "بی آئی ایس پی 8171 ڈائنامک سروے اور پورٹل ایرر کوڈز حل کرنے کا طریقہ",
    category: "Agriculture & Welfare",
    excerpt:
      "Seeing 'Under Verification' or 'Ineligible' on 8171.bisp.gov.pk? Understand BISP Dynamic Survey updates, 8171 SMS rules, and biometric fixes.",
    metaTitle: "BISP 8171 Dynamic Survey & Error Code Fix Guide 2026",
    metaDescription:
      "Fix BISP 8171 portal 'Under Verification' or 'Ineligible' status. Complete guide to BISP Dynamic Survey registration, 8171 SMS, and NADRA biometric verification.",
    date: "December 12, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://8171.bisp.gov.pk/",
    officialPortalLabel: "Check Status on 8171.bisp.gov.pk",
    overview: [
      { label: "Official Portal", value: "8171.bisp.gov.pk" },
      { label: "Official SMS", value: "8171 (Own CNIC SIM)" },
      { label: "Survey", value: "BISP Tehsil Dynamic Registration Desk" },
    ],
    sections: [
      {
        id: "dynamic-survey",
        heading: "How to Complete or Update Your BISP Dynamic Survey",
        paragraphs: [
          "Households whose socio-economic data is outdated or marked 'Under Verification' must visit their nearest BISP Tehsil Office with original CNIC, children's B-Forms, and latest electricity/gas bills.",
          "Always use 8171.bisp.gov.pk or SMS 8171 from a SIM registered on your own CNIC.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I update my BISP Dynamic Survey online from home?",
        answer: "No, Dynamic Survey registration and biometric updates must be completed in person at an official BISP Tehsil Registration Desk.",
      },
    ],
  },
  {
    slug: "apni-chhat-apna-ghar-pmt-score-60-and-pser-verification-2026",
    image: "/images/apni-chhat.jpg",
    title: "Apni Chhat Apna Ghar PMT Score <= 60 & PSER Verification Guide (2026)",
    urduTitle: "اپنی چھت اپنا گھر پی ایم ٹی سکور 60 اور پی ایس ای آر تصدیق گائیڈ 2026",
    category: "Housing",
    excerpt:
      "Understand why PMT Score <= 60 is required for Apni Chhat Apna Ghar interest-free housing loans and how PSER data affects your eligibility.",
    metaTitle: "Apni Chhat Apna Ghar PMT Score 60 & PSER Guide 2026",
    metaDescription:
      "Learn how PMT Score <= 60 and PSER registration work for CM Punjab Apni Chhat Apna Ghar interest-free housing loans on acag.punjab.gov.pk.",
    date: "December 12, 2026",
    readingTime: "4 min read",
    officialPortalUrl: "https://acag.punjab.gov.pk/",
    officialPortalLabel: "Check Status on acag.punjab.gov.pk",
    overview: [
      { label: "Official Portal", value: "acag.punjab.gov.pk" },
      { label: "PMT Threshold", value: "60 or Less (via PSER/NSER)" },
      { label: "Helpline", value: "0800-09100 (PHATA)" },
    ],
    sections: [
      {
        id: "pmt-score-60",
        heading: "What Is PMT Score <= 60 and Can You Check It Online?",
        paragraphs: [
          "The Proxy Means Test (PMT) score is calculated from your household's socio-economic registry (PSER/NSER). There is no public standalone website to view your exact numeric PMT score.",
          "To verify eligibility, log in directly to acag.punjab.gov.pk or call the official PHATA helpline at 0800-09100.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I calculate or edit my PMT score myself?",
        answer: "No. PMT scores are system-generated by government registries (PSER/NSER) based on verified household survey records.",
      },
    ],
  },
];
