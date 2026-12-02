export interface InstituteCityGroup {
  city: string;
  institutes: string[];
}

export interface HonhaarFAQ {
  id: string;
  question: string;
  answer: string;
}

export const HONHAAR_DISCIPLINES: string[] = [
  "Artificial Intelligence / Computer Science",
  "Robotics",
  "Climate Change",
  "Environmental Sciences",
  "Information Network",
  "Mobile System Applications",
  "Architecture",
  "Cyber Security",
  "Data Sciences, Mining and Analysis",
  "Innovation and Entrepreneurship",
  "Strategic Business Management",
  "Biochemical Engineering",
  "Biotechnology",
  "Molecular Genetics",
  "Space Sciences",
  "Business Analytics",
  "Hospitality Management",
  "Tourism Management",
  "Agri Business",
  "Archaeology",
  "Geography",
  "Film and Performing Arts",
  "Law",
  "Human Resources",
  "MBBS",
  "BDS",
  "Engineering Programs",
  "Business Administration",
  "Chemistry",
  "Zoology",
  "Botany",
  "Physics",
  "Mathematics",
  "Statistics",
  "English",
  "Urdu",
  "Punjabi",
  "Islamic Studies",
  "Education",
  "Agriculture and Allied Sciences",
  "Mass Communication",
  "Pharmacy / Allied Health Sciences",
  "Veterinary Sciences",
  "Nursing",
  "Coal Technology",
  "Civil Technology",
  "Electrical Technology",
  "Mechanical Technology",
  "Polymer Technology",
  "Textile Technology",
  "Chemical Technology",
  "Commerce / Economics",
  "Banking and Finance",
  "Political Sciences",
  "History",
  "Social Works",
  "Sociology",
  "Philosophy",
  "Geology",
  "GIS",
  "Fine Arts",
  "Arabic",
  "Public Administration",
  "HRM",
  "Psychology",
  "Water Technology",
  "Solar Manufacturing/ Technology",
  "Fisheries/ Wildlife",
  "Languages & Literature",
  "Persian",
];

export const HONHAAR_UNIVERSITIES: InstituteCityGroup[] = [
  { city: "Bhakkar", institutes: ["Thal University, Bhakkar"] },
  {
    city: "Bahawalpur",
    institutes: [
      "Cholistan University of Veterinary and Animal Sciences, Bahawalpur",
      "The Government Sadiq College Women University, Bahawalpur",
      "The Islamia University, Bahawalpur",
    ],
  },
  { city: "Chakwal", institutes: ["The University of Chakwal"] },
  {
    city: "Dera Ghazi Khan",
    institutes: [
      "The Ghazi University, Dera Ghazi Khan",
      "The Mir Chakar Khan Rind University of Technology Dera Ghazi Khan",
    ],
  },
  {
    city: "Faisalabad",
    institutes: [
      "The Faisalabad Medical University, Faisalabad",
      "The Government College University, Faisalabad",
      "The Government College Women University, Faisalabad",
      "The University of Agriculture, Faisalabad",
      "The University of Faisalabad, Faisalabad",
      "Lyallpur Institute of Advanced Studies",
      "Faisalabad Institute of Science and Technology",
    ],
  },
  {
    city: "Gujranwala",
    institutes: [
      "GIFT University, Gujranwala",
      "International Institute of Sciences, Arts, and Technology (IISAT), Gujranwala",
    ],
  },
  {
    city: "Gujrat",
    institutes: [
      "The University of Gujrat",
      "University of Chenab, Gujrat",
    ],
  },
  {
    city: "Islamabad",
    institutes: [
      "Bahria University, Islamabad",
      "FAST- National University of Computer & Emerging Sciences, Islamabad",
      "Pakistan Institute of Engineering and Applied Sciences (PIEAS) Islamabad",
      "Riphah International University, Islamabad",
      "Virtual University of Pakistan",
    ],
  },
  { city: "Jhang", institutes: ["The University of Jhang"] },
  { city: "Kamalia", institutes: ["The University of Kamalia"] },
  {
    city: "Lahore",
    institutes: [
      "The Fatima Jinnah Medical University, Lahore",
      "The Government College University, Lahore",
      "Information Technology University of the Punjab, Lahore",
      "The Khatamun Nabiyyeen University, Lahore",
      "The King Edward Medical University, Lahore",
      "The Lahore College for Women University, Lahore",
      "The Punjab Tianjin University of Technology, Lahore",
      "The Punjab Kinnaird College for Women, Lahore",
      "The University of Child Health Sciences, Lahore",
      "The University of Education, Lahore",
      "The University of Engineering & Technology, Lahore",
      "The University of Health Sciences, Lahore",
      "The University of Home Economics, Lahore",
      "The University of the Punjab, Lahore",
      "The University of Veterinary & Animal Sciences, Lahore",
      "Beaconhouse National University (BNU), Lahore",
      "Forman Christian College, Lahore",
      "Hajvery University",
      "Lahore University of Management Sciences (LUMS)",
      "Lahore Leads University, Lahore",
      "Lahore University of Biological and Applied Sciences",
      "Minhaj University Lahore",
      "National College of Business Administration & Economics (NCBA&E), Lahore",
      "Nur International University, Lahore",
      "Pakistan Institute of Fashion and Design, Lahore",
      "Qarshi University",
      "Rashid Latif Khan University",
      "The University of Lahore",
      "The Superior University, Lahore",
      "University of Central Punjab",
      "University of Management & Technology, Lahore",
      "University of South Asia, Lahore",
      "University of Science and Technology, Lahore",
    ],
  },
  { city: "Layyah", institutes: ["University of Layyah"] },
  {
    city: "Mandi Bahauddin",
    institutes: ["The University Of Rasul, Mandi Baha Uddin"],
  },
  {
    city: "Mianwali",
    institutes: [
      "The University of Mianwali",
      "Namal University, Mianwali",
    ],
  },
  {
    city: "Multan",
    institutes: [
      "Emerson University, Multan",
      "Muhammad Nawaz Sharif University of Engineering & Technology, Multan",
      "The Baha-ud-Din Zakariya University, Multan",
      "The Muhammad Nawaz Sharif University of Agriculture, Multan",
      "The Nishtar Medical University",
      "The Women University, Multan",
      "Multan University of Science and Technology (MUST), Multan",
      "NFC Institute of Engineering & Technology, Multan",
      "Times Institute, Multan",
      "University of Southern Punjab, Multan",
    ],
  },
  { city: "Murree", institutes: ["Kohsar University"] },
  { city: "Nankana Sahib", institutes: ["Baba Guru Nanak University"] },
  { city: "Narowal", institutes: ["The University of Narowal"] },
  { city: "Okara", institutes: ["The University of Okara"] },
  {
    city: "Rahim Yar Khan",
    institutes: [
      "Khwaja Fareed University of Engineering and Information Technology, Rahim Yar Khan",
      "Chenab University of Science and Technology, Rahim Yar Khan",
    ],
  },
  {
    city: "Rawalpindi",
    institutes: [
      "Pir Mehr Ali Shah Arid Agriculture University, Rawalpindi",
      "The Fatima Jinnah Women University, Rawalpindi",
      "The Rawalpindi Medical University",
      "The Rawalpindi Women University, Rawalpindi",
    ],
  },
  { city: "Sahiwal", institutes: ["The University of Sahiwal"] },
  {
    city: "Sargodha",
    institutes: [
      "The University of Sargodha",
      "Al-Karam International Institute, Bhera",
    ],
  },
  {
    city: "Sheikhupura",
    institutes: ["Nippon Institute of Advanced Sciences, Sheikhupura"],
  },
  {
    city: "Sialkot",
    institutes: [
      "The Government College Women University, Sialkot",
      "University of Sialkot, Sialkot",
      "Grand Asian University Sialkot",
    ],
  },
  {
    city: "Swabi",
    institutes: [
      "Ghulam Ishaq Khan Institute of Engineering Sciences and Technology",
    ],
  },
  {
    city: "Taxila",
    institutes: ["The University of Engineering & Technology, Taxila"],
  },
  { city: "Wah Cantt", institutes: ["University of Wah, Wah Cantt"] },
];

export const HONHAAR_COLLEGES: InstituteCityGroup[] = [
  {
    city: "Punjab HED Public Colleges",
    institutes: [
      "All Higher Education Department (HED) Public Sector Graduate & Associate Colleges across 36 Districts of Punjab offering 4-Year BS Programmes",
      "Government Graduate College Sargodha",
      "Government Ambala Muslim Graduate College Sargodha",
      "Government Graduate College for Women Chandni Chowk Sargodha",
      "Government Islamia Graduate College Civil Lines Lahore",
      "Government MAO Graduate College Lahore",
      "Government Postgraduate College Faisalabad",
      "Government Emerson / Alamdar Colleges Multan & Rawalpindi",
    ],
  },
];

export const HONHAAR_MEDICAL_COLLEGES: InstituteCityGroup[] = [
  {
    city: "Public Sector Medical & Dental Colleges (Punjab)",
    institutes: [
      "King Edward Medical University, Lahore",
      "Allama Iqbal Medical College, Lahore",
      "Services Institute of Medical Sciences (SIMS), Lahore",
      "Fatima Jinnah Medical University, Lahore",
      "Ameer-ud-Din Medical College (PGMI), Lahore",
      "de'Montmorency College of Dentistry, Lahore",
      "Rawalpindi Medical University, Rawalpindi",
      "Nishtar Medical University & Institute of Dentistry, Multan",
      "Faisalabad Medical University (PMC), Faisalabad",
      "Quaid-e-Azam Medical College, Bahawalpur",
      "Sargodha Medical College (UOS), Sargodha",
      "Gujranwala Medical College, Gujranwala",
      "Sahiwal Medical College, Sahiwal",
      "Khawaja Muhammad Safdar Medical College, Sialkot",
      "Sheikh Zayed Medical College, Rahim Yar Khan",
      "Dera Ghazi Khan Medical College, D.G. Khan",
    ],
  },
];

export const HONHAAR_33_FAQS: HonhaarFAQ[] = [
  {
    id: "01",
    question: "Who is eligible to apply for the Honhaar Scholarship Program?",
    answer:
      "Students domiciled in any district of Punjab who meet the prescribed academic, financial, and enrollment criteria are eligible to apply. It covers: (1) 1st Semester / 1st Year Students (Fall 2026) enrolled in selected disciplines at selected public sector universities, Public Sector Medical & Dental Colleges, HED colleges, and partner Federal/Private HEIs; and (2) 2nd Semester / Year Onward Students enrolled in selected disciplines at eligible public sector universities, public sector medical and dental colleges, and HED colleges.",
  },
  {
    id: "02",
    question: "What is the last date to apply for Phase-IV?",
    answer:
      "Applications follow the official PHEC cycle schedule (previous cycle closing was November 9, 2026; always verify active portal status on honhaarscholarship.punjabhec.gov.pk).",
  },
  {
    id: "03",
    question: "Can students from private universities apply for the Honhaar Scholarship?",
    answer:
      "Yes, 1st semester/1st year students enrolled in selected partner private/federal universities (such as LUMS, FAST, BNU, UCP, UMT, UOL, Superior, GIKI, etc.) are eligible if their monthly family income is below Rs. 500,000 and they meet the minimum marks criteria.",
  },
  {
    id: "04",
    question: "Are students from private or affiliated colleges eligible for the scholarship?",
    answer:
      "No, students enrolled in private or affiliated colleges are generally not covered; only listed public sector universities, selected partner private/federal HEIs, public sector medical/dental colleges, and HED public colleges are eligible.",
  },
  {
    id: "05",
    question: "Are students from HED colleges eligible to apply?",
    answer:
      "Yes, students enrolled in BS programs at Punjab Higher Education Department (HED) public sector colleges are eligible for both 1st semester and 2nd semester onward categories.",
  },
  {
    id: "06",
    question: "Are students enrolled in the 2nd semester/year onward eligible to apply?",
    answer:
      "Yes, 2nd semester / year onward students in eligible public sector universities, public sector medical & dental colleges, and HED colleges can apply if they meet the ≥ 70% (Sciences) / ≥ 65% (Arts) or ≥ 60% (MBBS/BDS) CGPA/percentage criteria.",
  },
  {
    id: "07",
    question: "Are students in their final semester/year eligible to apply?",
    answer:
      "Students in eligible ongoing semesters of public sector universities/HED colleges/medical colleges may apply as per PHEC notification for that phase, provided they have not already completed their degree.",
  },
  {
    id: "08",
    question: "Are there any age or gender restrictions?",
    answer:
      "No! As officially stated on the Honhaar portal, there is NO Age Limit and NO Gender restriction — both male and female students of any age can apply.",
  },
  {
    id: "09",
    question: "Is a Punjab domicile mandatory?",
    answer:
      "Yes, a valid domicile of any district of Punjab province is strictly mandatory.",
  },
  {
    id: "10",
    question: "Can students apply if their domicile certificate is under process?",
    answer:
      "Students should upload a valid Punjab domicile certificate before final university scrutiny; if under process, attach the official e-Khidmat/DC office receipt and update it before verification.",
  },
  {
    id: "11",
    question: "What are the minimum academic requirements for 1st semester/1st year students (Fall 2026)?",
    answer:
      "Public Sector Universities/Colleges: ≥ 70% (Sciences), ≥ 65% (Arts). MBBS/BDS Public Medical & Dental Colleges: ≥ 80%. Federal & Private Universities: ≥ 70% (Sciences), ≥ 65% (Arts). HED Colleges: ≥ 65% (Sciences), ≥ 60% (Arts). Merit weightage is 30% Matric + 70% Intermediate.",
  },
  {
    id: "12",
    question: "What are the minimum academic requirements for students enrolled in the 2nd semester/year onward?",
    answer:
      "Public Sector Universities / Colleges: ≥ 70% (Sciences), ≥ 65% (Arts) in latest GPA/CGPA/annual exam. MBBS/BDS Public Medical & Dental Colleges: ≥ 60%.",
  },
  {
    id: "13",
    question: "What does CGPA mean?",
    answer:
      "CGPA stands for Cumulative Grade Point Average, representing your overall academic percentage/grade across completed semesters.",
  },
  {
    id: "14",
    question: "What if a student's latest examination result has not been announced?",
    answer:
      "For 1st semester applicants, Matric (30%) and Intermediate (70%) results are used. For onward semesters, your latest declared semester GPA/CGPA or annual result is required.",
  },
  {
    id: "15",
    question: "How can students apply for the Honhaar Scholarship?",
    answer:
      "Students apply 100% online through the official PHEC portal honhaarscholarship.punjabhec.gov.pk by registering with their CNIC and filling Personal, Educational, and Socio-Economic details.",
  },
  {
    id: "16",
    question: "Is submission of a hard copy of the application required?",
    answer:
      "No hard copy needs to be sent to PHEC by post. However, keep your printed form and original documents ready if your university's Financial Aid Office requests verification.",
  },
  {
    id: "17",
    question: "Is there any application fee?",
    answer:
      "No, applying for the Honhaar Scholarship is completely free.",
  },
  {
    id: "18",
    question: "What should students do if their degree program is not listed on the portal?",
    answer:
      "Only the 70 selected disciplines notified by PHEC are eligible. Contact your university's Focal Person or PHEC Help Desk if your degree title falls under an allied discipline.",
  },
  {
    id: "19",
    question: "Can students apply using their roll number if they do not have a registration number?",
    answer:
      "Yes, newly admitted 1st semester students who have not yet received a university registration number can enter their admission/roll number.",
  },
  {
    id: "20",
    question: "How can applicants correct incorrect information after submitting an application?",
    answer:
      "Once submitted, contact your university's Institutional Focal Person / Financial Aid Office so they can unlock or verify your record during scrutiny.",
  },
  {
    id: "21",
    question: "What happens if the institutional focal person rejects an application due to incorrect information or credentials?",
    answer:
      "Rejected applications due to false or mismatched credentials cannot be reconsidered for that cycle, so verify all marks and income details carefully before submitting.",
  },
  {
    id: "22",
    question: "Which documents are required to apply for Phase-IV?",
    answer:
      "Student CNIC/B-Form, Father/Guardian CNIC, Punjab Domicile, Matric & FSc Result Cards, University Admission Letter / Fee Challan, and Family Income Affidavit on E-Stamp paper.",
  },
  {
    id: "23",
    question: "What is the income eligibility criterion for Phase-IV?",
    answer:
      "Monthly family income must be less than Rs. 350,000/- for Public Sector HEIs and Rs. 500,000/- for Federal / Private Sector HEIs.",
  },
  {
    id: "24",
    question: "Is an affidavit required as proof of family income?",
    answer:
      "Yes, a signed Income Affidavit on E-Stamp paper is mandatory.",
  },
  {
    id: "25",
    question: "What is the minimum value of stamp paper required for the income affidavit?",
    answer:
      "A minimum Rs. 50 or Rs. 100 E-Stamp paper (as per Punjab E-Stamping rules) attested by an Oath Commissioner is required.",
  },
  {
    id: "26",
    question: "Where can applicants obtain the affidavit template?",
    answer:
      "The official Sample Affidavit template is available for download directly inside the Honhaar Scholarship portal (honhaarscholarship.punjabhec.gov.pk).",
  },
  {
    id: "27",
    question: "How will applicants be selected for the scholarship?",
    answer:
      "Selection is 100% merit-based (30% Matric + 70% Intermediate for 1st semester; CGPA/percentage for onward semesters) following institutional verification.",
  },
  {
    id: "28",
    question: "Does the scholarship cover all educational expenses?",
    answer:
      "It covers 100% of your university tuition fee. Hostel, mess, and personal transport costs are not covered.",
  },
  {
    id: "29",
    question: "Can a student receive the Honhaar Scholarship while receiving financial assistance from another source?",
    answer:
      "No, students already availing any other full tuition fee scholarship (e.g., PEEF or HEC Need-Based) cannot hold two tuition scholarships simultaneously.",
  },
  {
    id: "30",
    question: "How will applicants be informed about the status of their applications?",
    answer:
      "Applicants can track live scrutiny and selection status directly through their portal dashboard and SMS/email alerts.",
  },
  {
    id: "31",
    question: "What should applicants do if they encounter a problem while submitting their applications?",
    answer:
      "Contact the official PHEC Honhaar Help Desk via email at honhaar@punjabhec.gov.pk or call 042-99231903 / 042-99231904.",
  },
  {
    id: "32",
    question: "Are all academic disciplines eligible under Phase-IV?",
    answer:
      "No, only the 70 selected disciplines listed in the Disciplines tab (covering AI/CS, Engineering, MBBS/BDS, Sciences, Social Sciences, Business, and Languages) are eligible.",
  },
  {
    id: "33",
    question: "Where can applicants obtain authentic information about the Honhaar Scholarship Program?",
    answer:
      "Always rely on the official PHEC portal honhaarscholarship.punjabhec.gov.pk or verified informational guides like HonhaarBikeUpdate.com.",
  },
];
