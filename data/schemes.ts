export type SchemeStatus = "Open" | "Closed" | "Coming Soon" | "Distribution Soon" | "Phase 2 Running";

export interface SchemeItem {
  id: string;
  slug: string;
  title: string;
  urduTitle: string;
  shortDescription: string;
  date: string;
  status: SchemeStatus;
  statusVariant: "open" | "closed" | "soon";
  image: string;
  imageAlt: string;
  officialPortal: string;
  category: string;
  keywords: string[];
  overview: {
    schemeName: string;
    launchedBy: string;
    totalUnitsOrSeats: string;
    financialSupport: string;
    lastDate: string;
    officialWebsite: string;
    status: string;
  };
}

export const SITE_CONFIG = {
  name: "Honhaar Ebikes",
  domain: "Honhaar Ebikes.com",
  url: "https://www.honhaarebikes.com",
  tagline: "Sarkari Schemes Ki Sab Se Tez Aur Sachi Update - Sargodha, Punjab, Pakistan",
  helplineReference: "042-99212260",
  authorTeam: "Sargodha Student Team (University of Sargodha - 6th Semester, MAD & E-Commerce)",
  email: "contact@honhaarebikes.com",
  whatsappChannel: "https://whatsapp.com/channel/0029VaHonhaarEbikes",
  facebookPage: "https://facebook.com/HonhaarEbikes",
  youtubeChannel: "https://youtube.com/@HonhaarEbikes",
};

export const BREAKING_NEWS = [
  "NEW (Dec 12, 2026): BOP '9267' SMS & Guarantor Biometric + Physical Verification Lazmi — Dec 15 Batch Delivery Se Pehle Mukammal Karein",
  "E-Bike Balloting Result Live at bikes.punjab.gov.pk/ballot-result (100,000 Bikes) — Fail Verification Seats Shift to Waiting List",
  "Honhaar Scholarship Phase IV (Dec 2026): Public Universities (UOS, PU, BZU, GCUF) Physical Document Verification & Interviews Jari",
  "BISP 8171 Quarterly Stipend Rs 14,500 Digital Wallet Disbursement Jari | Apni Chhat Apna Ghar Portal Tracking Active",
];

export const SCHEMES: SchemeItem[] = [
  {
    id: "honhaar-scholarship-2026",
    slug: "/honhaar-scholarship-2026",
    title: "Honhaar Scholarship 2026",
    urduTitle: "ہونہار سکالرشپ پروگرام 2026",
    shortDescription:
      "100% tuition fee coverage for 50,000 deserving students across Punjab public & selected private universities.",
    date: "Updated: December 2026",
    status: "Open",
    statusVariant: "open",
    image: "/images/honhaar-scholarship.jpg",
    imageAlt: "Honhaar Scholarship 2026 Pakistani university students happy on campus",
    officialPortal: "https://honhaarscholarship.punjabhec.gov.pk/",
    category: "Education & Scholarships",
    keywords: [
      "Honhaar Scholarship 2026",
      "Honhaar Scholarship Apply Online",
      "Honhaar Scholarship Last Date",
    ],
    overview: {
      schemeName: "CM Punjab Honhaar Merit Scholarship Programme",
      launchedBy: "Government of Punjab / PHEC",
      totalUnitsOrSeats: "50,000 Scholarships",
      financialSupport: "100% Tuition Fee Free (Income limit Rs 350,000/month)",
      lastDate: "9 November 2026 (Phase-wise verification active)",
      officialWebsite: "honhaarscholarship.punjabhec.gov.pk",
      status: "Open / Verification Active",
    },
  },
  {
    id: "e-bike-scheme-phase-3",
    slug: "/e-bike-scheme-phase-3",
    title: "CM Punjab E-Bike Scheme Phase 3",
    urduTitle: "سی ایم پنجاب ای بائیک سکیم فیز 3",
    shortDescription:
      "100,000 electric & petrol bikes on easy Rs 3,028 monthly installments with Rs 90,000 government subsidy.",
    date: "Distribution: 15 December 2026",
    status: "Distribution Soon",
    statusVariant: "soon",
    image: "/images/ebike-scooty.jpg",
    imageAlt: "CM Punjab E-Bike Scheme Phase 3 pink and black electric scooty",
    officialPortal: "https://bikes.punjab.gov.pk/",
    category: "Student & Youth Transport",
    keywords: [
      "CM Punjab E-Bike Scheme",
      "E-Bike Scheme Phase 3",
      "E-Bike Status Check by CNIC",
    ],
    overview: {
      schemeName: "Chief Minister Youth Initiative E-Bike Scheme Phase 3",
      launchedBy: "Transport Department, Government of Punjab",
      totalUnitsOrSeats: "100,000 Bikes (E-Bikes & Petrol Bikes)",
      financialSupport: "Rs 199,000 Price | Rs 90,000 Subsidy | Rs 3,028/mo (36 months)",
      lastDate: "Distribution Starting 15 December 2026",
      officialWebsite: "bikes.punjab.gov.pk",
      status: "Distribution Soon",
    },
  },
  {
    id: "apni-chhat-apna-ghar",
    slug: "/apni-chhat-apna-ghar",
    title: "Apni Chhat Apna Ghar Scheme",
    urduTitle: "اپنی چھت اپنا گھر سکیم",
    shortDescription:
      "Interest-free housing loans up to Rs 15 Lakh for low-income families in Punjab to build their own homes.",
    date: "Phase 2 Running - Dec 2026",
    status: "Phase 2 Running",
    statusVariant: "open",
    image: "/images/apni-chhat.jpg",
    imageAlt: "Apni Chhat Apna Ghar Scheme affordable housing Punjab Pakistan",
    officialPortal: "https://acag.punjab.gov.pk/",
    category: "Housing & Welfare",
    keywords: ["Apni Chhat Apna Ghar", "ACAG Punjab Apply Online"],
    overview: {
      schemeName: "Apni Chhat Apna Ghar Housing Programme",
      launchedBy: "Punjab Housing & Town Planning Agency (PHATA)",
      totalUnitsOrSeats: "100,000 Affordable Houses",
      financialSupport: "Up to Rs 1.5 Million Interest-Free Loan (7-9 Years)",
      lastDate: "Ongoing Phase 2 Registration",
      officialWebsite: "acag.punjab.gov.pk",
      status: "Phase 2 Running",
    },
  },
  {
    id: "pm-laptop-scheme",
    slug: "/pm-laptop-scheme",
    title: "PM Youth Laptop Scheme",
    urduTitle: "وزیراعظم لیپ ٹاپ سکیم",
    shortDescription:
      "Merit-based free laptops for high-achieving BS, MS, and PhD students in HEC-recognized universities.",
    date: "Phase 4 Closed - Next Update Soon",
    status: "Closed",
    statusVariant: "closed",
    image: "/images/laptop-scheme.jpg",
    imageAlt: "PM Laptop Scheme Pakistan university student studying on laptop",
    officialPortal: "https://laptop.pmyp.gov.pk/",
    category: "Education & Digital",
    keywords: ["PM Laptop Scheme", "Laptop Scheme Pakistan 2026"],
    overview: {
      schemeName: "Prime Minister's Youth Laptop Scheme",
      launchedBy: "Higher Education Commission (HEC) Pakistan",
      totalUnitsOrSeats: "100,000 Laptops per Phase",
      financialSupport: "100% Free Core i7 / Latest Gen Laptop",
      lastDate: "Phase 4 Closed (Phase 5 Expected 2027)",
      officialWebsite: "laptop.pmyp.gov.pk",
      status: "Closed",
    },
  },
  {
    id: "kisan-tractor-scheme",
    slug: "/kisan-tractor-scheme",
    title: "CM Punjab Green Tractor Scheme",
    urduTitle: "کسان گرین ٹریکٹر سکیم 2026",
    shortDescription:
      "Subsidy up to Rs 10 Lakh per tractor for Punjab farmers owning 1 to 50 acres of agricultural land.",
    date: "Next Phase Coming Soon",
    status: "Coming Soon",
    statusVariant: "soon",
    image: "/images/kisan-tractor.jpg",
    imageAlt: "Kisan Green Tractor Scheme 2026 Punjab agriculture support",
    officialPortal: "https://gts.punjab.gov.pk/",
    category: "Agriculture & Farmers",
    keywords: ["Kisan Tractor Scheme 2026", "CM Punjab Green Tractor"],
    overview: {
      schemeName: "Chief Minister Punjab Green Tractor Scheme",
      launchedBy: "Agriculture Department, Government of Punjab",
      totalUnitsOrSeats: "9,500+ Subsidized Tractors",
      financialSupport: "Rs 10 Lakh Direct Government Subsidy",
      lastDate: "New Balloting Coming Soon",
      officialWebsite: "gts.punjab.gov.pk",
      status: "Coming Soon",
    },
  },
  {
    id: "bisp-8171",
    slug: "/bisp-8171",
    title: "BISP 8171 Kafalat Payment",
    urduTitle: "بے نظیر انکم سپورٹ 8171",
    shortDescription:
      "Quarterly financial assistance & Taleemi Wazaif verification through official 8171 web portal & SMS.",
    date: "Updated: December 2026",
    status: "Open",
    statusVariant: "open",
    image: "/images/bisp-8171.jpg",
    imageAlt: "BISP 8171 payment check and verification guide Pakistan",
    officialPortal: "https://8171.bisp.gov.pk/",
    category: "Social Welfare",
    keywords: ["BISP 8171", "8171 Payment Check"],
    overview: {
      schemeName: "Benazir Income Support Programme (8171)",
      launchedBy: "Government of Pakistan",
      totalUnitsOrSeats: "9.3 Million+ Deserving Families",
      financialSupport: "Quarterly Kafalat Stipend + Taleemi Wazaif",
      lastDate: "Dynamic Survey Open Year-Round",
      officialWebsite: "8171.bisp.gov.pk",
      status: "Open",
    },
  },
];
