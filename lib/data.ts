// NEXUS Learning — cloned data set
// All batch listing data is sourced from https://nexuslearnings.ai.studio/pw
// Per-batch detail pages are templated from the real Arjuna JEE 2027 batch
// (subjects, teachers, demo videos) collected from the source site.

const IMG = "https://static.pw.live/5eb393ee95fab7468a79d189/ADMIN/";
const CF = "https://d2bps9p1kiy4ka.cloudfront.net/5eb393ee95fab7468a79d189/";

export type FilterTag =
  | "All"
  | "Online"
  | "Offline"
  | "JEE"
  | "NEET"
  | "Class 11"
  | "Class 12"
  | "UPSC"
  | "GATE"
  | "Olympiad";

export const FILTER_TABS: FilterTag[] = [
  "All",
  "Online",
  "Offline",
  "JEE",
  "NEET",
  "Class 11",
  "Class 12",
  "UPSC",
  "GATE",
  "Olympiad",
];

export type Batch = {
  id: string;
  name: string;
  exam: string;
  language: string;
  batchType: string;
  image: string;
  price: number;
  discount: string;
  free: boolean;
  startDate: string;
  filters: FilterTag[];
};

export const BATCHES: Batch[] = [
  {
    id: "698ad3519549b300a5e1cc6a",
    name: "Arjuna JEE 2027",
    exam: "JEE",
    language: "Hinglish",
    batchType: "Multiple plans inside",
    image: IMG + "bb464a1b-1525-48df-8c4e-a7e607038bf7.jpeg",
    price: 3359,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 13 Apr 2026",
    filters: ["All", "Online", "JEE", "Class 11", "Class 12"],
  },
  {
    id: "6779345c20fa0756e4a7fd08",
    name: "Lakshya JEE 2027",
    exam: "JEE",
    language: "Hinglish",
    batchType: "Multiple plans inside",
    image: IMG + "840830ff-b6f8-41c0-b969-f7f31bad92db.jpeg",
    price: 2099,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 26 Mar 2026",
    filters: ["All", "Online", "JEE", "Class 12"],
  },
  {
    id: "698ad35209494b495cfcc9c4",
    name: "Prayas 2027",
    exam: "Academic & Competitive",
    language: "Hinglish",
    batchType: "PW Batch",
    image: IMG + "6a95f5ca-dd0c-47a2-b208-02c695c0f037.png",
    price: 2099,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 22 Apr 2026",
    filters: ["All", "Online", "Class 12"],
  },
  {
    id: "697cddabf050baa08837223e",
    name: "PARISHRAM 2027 (Class 12th)",
    exam: "Academic & Competitive",
    language: "Hinglish",
    batchType: "PW Batch",
    image: IMG + "503428a1-41c2-4251-88b3-aa816ec9cffc.png",
    price: 3080,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 23 Apr 2026",
    filters: ["All", "Online", "Class 12"],
  },
  {
    id: "69897f0a4c12aeb013d4ea52",
    name: "Yakeen 2027",
    exam: "Academic & Competitive",
    language: "Hinglish",
    batchType: "PW Batch",
    image: IMG + "ae0f6c39-5c61-443e-8645-862da0d70c41.png",
    price: 4899,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 15 Apr 2026",
    filters: ["All", "Online", "NEET", "Class 12"],
  },
  {
    id: "6ad06016c385d2692cc98989",
    name: "Caiib Fastrack + MCQ Batch Dec 2026 with Test Series",
    exam: "Academic & Competitive",
    language: "Hinglish",
    batchType: "PW Batch",
    image: IMG + "8df420d4-26ed-45b7-86d4-82c2b547779c.png",
    price: 3919,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 28 Oct 2027",
    filters: ["All", "Online"],
  },
  {
    id: "68bfffbee313bed3a8b9ace2",
    name: "Super 1500 GATE 2028 Batch - (Hinglish) - Civil",
    exam: "Academic & Competitive",
    language: "Hinglish",
    batchType: "PW Batch",
    image: IMG + "bb464a1b-1525-48df-8c4e-a7e607038bf7.jpeg",
    price: 2100,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 27 Sep 2027",
    filters: ["All", "Online", "GATE"],
  },
  {
    id: "6aec60ded15c522d06b54294",
    name: "Uday Maharashtra (Class 11th) 2028",
    exam: "Academic & Competitive",
    language: "Bilingual",
    batchType: "PW Batch",
    image: IMG + "e48dc546-9465-41f3-b0b2-99617f6cd67e.png",
    price: 5180,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 19 Jul 2027",
    filters: ["All", "Online", "Class 11"],
  },
  {
    id: "6aec6630c85bbe1d22845704",
    name: "NEEV 2028 (Class 9th) Maharashtra",
    exam: "Academic & Competitive",
    language: "Bilingual",
    batchType: "PW Batch",
    image: IMG + "6cce7056-e3c5-4681-9447-14f068d3f4ba.png",
    price: 4480,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 27 Jun 2027",
    filters: ["All", "Online"],
  },
  {
    id: "6ae08ddac5c318ccf9d4cff2",
    name: "Pragati 2 PUC 2028",
    exam: "Academic & Competitive",
    language: "Kannada",
    batchType: "PW Batch",
    image: IMG + "dbd1dca6-01dd-4dc4-b8f2-de6d6e7f3442.png",
    price: 4899,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 15 Jun 2027",
    filters: ["All", "Online", "Class 12"],
  },
  {
    id: "6aca0b5618a51d79e757e94f",
    name: "Select 360 - Mains Test Series 2027 (हिंदी)",
    exam: "Academic & Competitive",
    language: "Hindi",
    batchType: "PW Batch",
    image: IMG + "4b33881b-8568-4cd2-b5fb-2b8ec7fa29ee.png",
    price: 350,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 14 Jun 2027",
    filters: ["All", "Online", "UPSC"],
  },
  {
    id: "6ae093f37b4fd9488a1d7e51",
    name: "Yakeen NEET Kannada 2028",
    exam: "NEET",
    language: "Kannada",
    batchType: "PW Batch",
    image: IMG + "22f65496-15eb-4ba8-8323-3278a6d13bf0.png",
    price: 5599,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 08 Jun 2027",
    filters: ["All", "Online", "NEET", "Class 12"],
  },
  {
    id: "6ad1f45141e7cf0749ae68f5",
    name: "Parishram Maharashtra HSC 2028",
    exam: "Academic & Competitive",
    language: "Bilingual",
    batchType: "PW Batch",
    image: IMG + "de04a34e-9fe2-4ab5-8c0d-87881350dd85.png",
    price: 5320,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 18 May 2027",
    filters: ["All", "Online", "Class 12"],
  },
  {
    id: "6ae0a2a961306a7635da8950",
    name: "Arjuna KCET 2028",
    exam: "Academic & Competitive",
    language: "Kannada",
    batchType: "PW Batch",
    image: IMG + "5d0d7746-d13e-4a4a-aa14-f3e44d4b0c98.png",
    price: 4899,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 11 May 2027",
    filters: ["All", "Online", "JEE", "Class 12"],
  },
  {
    id: "6ae0ad7db2129ee42f36153f",
    name: "Khadgam AP 10th Class 2028",
    exam: "Academic & Competitive",
    language: "Telugu",
    batchType: "PW Batch",
    image: IMG + "c4471e97-2c41-4ba9-a3ab-becf44d3b699.png",
    price: 2799,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 10 May 2027",
    filters: ["All", "Online"],
  },
  {
    id: "6ae0aa9c1d682c0977acd5ff",
    name: "Khadgam TG 10th Class 2028",
    exam: "Academic & Competitive",
    language: "Telugu",
    batchType: "PW Batch",
    image: IMG + "2fd6a9f1-6b02-455c-84b6-e9887e0cb5d1.png",
    price: 2799,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 10 May 2027",
    filters: ["All", "Online"],
  },
  {
    id: "6acf358e070222b2b3b66b8a",
    name: "UDAY Power Batch Target 2029 1.2 (FSA12AB27)",
    exam: "Academic & Competitive",
    language: "Hinglish",
    batchType: "PW Batch",
    image: IMG + "69e6176b-8080-40d6-b231-de35e8675184.jpg",
    price: 7000,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 03 May 2027",
    filters: ["All", "Online", "Class 12"],
  },
  {
    id: "6ace093c7f34f9fab31cf0cd",
    name: "UDAY Power Batch Target 2028 1.1 (FSA11AB27)",
    exam: "Academic & Competitive",
    language: "Hinglish",
    batchType: "PW Batch",
    image: IMG + "db61de9a-0770-444b-a9e1-952410110f00.jpg",
    price: 7000,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 03 May 2027",
    filters: ["All", "Online", "Class 12"],
  },
  {
    id: "6ad31fce7d9f2b9f4bc34ee6",
    name: "Udaan Gujarati 2028",
    exam: "Academic & Competitive",
    language: "Gujrati",
    batchType: "PW Batch",
    image: IMG + "fc8c5052-6fa2-4ff3-901a-a35cfa018dca.png",
    price: 4620,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 27 Apr 2027",
    filters: ["All", "Online"],
  },
  {
    id: "6ad1ee7964c37506fc6196b7",
    name: "Udaan 2028 (Class 10th) Maharashtra",
    exam: "Academic & Competitive",
    language: "Bilingual",
    batchType: "PW Batch",
    image: IMG + "4bda495f-4da0-465c-9bcf-487860ec2e42.png",
    price: 5600,
    discount: "100% OFF",
    free: true,
    startDate: "Started on 26 Apr 2027",
    filters: ["All", "Online"],
  },
];

export function getBatchById(id: string): Batch | undefined {
  return BATCHES.find((b) => b.id === id);
}

// ---- Teachers (sourced from Arjuna JEE 2027 "Know Your Teachers") ----
export type Teacher = {
  name: string;
  subject: string;
  field: "Physics" | "Chemistry" | "Maths" | "Biology";
  exp?: number;
  image: string;
};

const TEACHERS: Teacher[] = [
  { name: "Rajwant Singh Sir", subject: "Physics", field: "Physics", exp: 11, image: IMG + "a8a8837e-fa4d-4355-bbd5-214512154c23.png" },
  { name: "Rahul Dudi Sir", subject: "Chemistry", field: "Chemistry", exp: 13, image: IMG + "c4994a81-8d4e-4225-826d-72339ab3610e.png" },
  { name: "Kunwar Om Pandey Sir", subject: "Inorganic Chemistry", field: "Chemistry", exp: 11, image: IMG + "ecc5f817-8b53-4e59-b58c-979c473e2315.png" },
  { name: "Sachin Jakhar Sir", subject: "Mathematics", field: "Maths", exp: 13, image: IMG + "7ecbae73-2fda-4189-8f39-c8f71dff1110.png" },
  { name: "Amitabh Sharma Sir", subject: "Inorganic Chemistry", field: "Chemistry", exp: 20, image: IMG + "0a398e4a-cbe6-4c10-9cb2-6cd6a5c8d891.png" },
  { name: "Ashutosh Gautam Sir", subject: "Organic Chemistry", field: "Chemistry", image: IMG + "6d43e0ff-3120-4bfd-8313-8060a026cbd3.png" },
  { name: "Amarnath Anand Sir", subject: "Mathematics", field: "Maths", exp: 21, image: IMG + "540cf01e-f91a-4408-bf53-931b70fe8270.png" },
  { name: "Vijay Kumar Tripathi Sir", subject: "Physical Chemistry", field: "Chemistry", image: IMG + "7b0810c2-b23a-463f-b8cc-3d22cdfc1cce.png" },
  { name: "Varun Chauhan Sir", subject: "Physics", field: "Physics", image: IMG + "deed3f9e-6911-4893-b3f3-9e51c0bbcefa.png" },
  { name: "Pankaj Sijariya Sir", subject: "Organic Chemistry", field: "Chemistry", exp: 17, image: IMG + "c4de34da-84f8-4a89-960a-dbdec7122b07.png" },
  { name: "Saleem Ahmad Sir", subject: "Physics", field: "Physics", exp: 13, image: IMG + "60062667-872c-4451-b40a-36cc36e1b7b3.png" },
];

// ---- Subject sets per exam type ----
type SubjectInfo = { name: string; lectures: number; chapters: number; field: Teacher["field"]; icon: string };
const SUBJECT_ICONS: Record<Teacher["field"], string> = {
  Physics: IMG + "a66e1a97-1462-4829-9efd-7168bdd9b726.png",
  Chemistry: IMG + "9a88cbe7-3356-4351-83eb-0770e1bc8e2f.png",
  Maths: IMG + "2092c715-5662-4aa1-a490-8cdccfba61c3.png",
  Biology: IMG + "5ed575e3-0129-45c7-a070-dfb071ee298e.png",
};
const SUBJECT_SETS: Record<string, SubjectInfo[]> = {
  JEE: [
    { name: "Physics", lectures: 159, chapters: 35, field: "Physics", icon: SUBJECT_ICONS.Physics },
    { name: "Physical Chemistry", lectures: 110, chapters: 20, field: "Chemistry", icon: SUBJECT_ICONS.Chemistry },
    { name: "Inorganic Chemistry", lectures: 49, chapters: 18, field: "Chemistry", icon: SUBJECT_ICONS.Chemistry },
    { name: "Organic Chemistry", lectures: 80, chapters: 19, field: "Chemistry", icon: SUBJECT_ICONS.Chemistry },
    { name: "Mathematics", lectures: 145, chapters: 35, field: "Maths", icon: SUBJECT_ICONS.Maths },
  ],
  NEET: [
    { name: "Physics", lectures: 142, chapters: 30, field: "Physics", icon: SUBJECT_ICONS.Physics },
    { name: "Chemistry", lectures: 130, chapters: 28, field: "Chemistry", icon: SUBJECT_ICONS.Chemistry },
    { name: "Botany", lectures: 120, chapters: 25, field: "Biology", icon: SUBJECT_ICONS.Biology },
    { name: "Zoology", lectures: 118, chapters: 25, field: "Biology", icon: SUBJECT_ICONS.Biology },
  ],
  GENERIC: [
    { name: "Physics", lectures: 120, chapters: 25, field: "Physics", icon: SUBJECT_ICONS.Physics },
    { name: "Chemistry", lectures: 110, chapters: 22, field: "Chemistry", icon: SUBJECT_ICONS.Chemistry },
    { name: "Mathematics", lectures: 130, chapters: 28, field: "Maths", icon: SUBJECT_ICONS.Maths },
    { name: "Biology", lectures: 100, chapters: 20, field: "Biology", icon: SUBJECT_ICONS.Biology },
  ],
};

// ---- Demo videos (sourced from Arjuna JEE 2027 enroll page) ----
export type DemoVideo = { title: string; type: string; by: string; date: string; thumb: string };
const DEMO_THUMBS = [
  IMG + "e28f06f5-a560-46f8-a8c7-72f8384ac356.png",
  IMG + "a62d45a7-4e09-4b96-9b00-7fe940dd06cf.png",
  IMG + "9902f19e-b7c2-47f7-9785-d6efca27b8d5.png",
  IMG + "e5c265b4-5f46-428d-a290-7245f82302e3.jpeg",
  IMG + "d47c4539-21e7-44b8-8c53-bfaccf53ca36.png",
  IMG + "5eff6c67-a024-40e4-b1b1-6191c7f7bd12.png",
];
const DEMO_TITLES = [
  "Demo Lecture By Rajwant Sir",
  "Demo Lecture By Rahul Dudi Sir",
  "Demo Lecture of Kunwar Om Pandey Sir",
  "Demo Lecture of Ashutosh Gautam Sir",
  "Demo Lecture By Sachin Jakhar Sir",
  "Demo Lecture of Pankaj Sijariya Sir",
];
const DEMO_DATES = [
  "13 March 2026",
  "13 March 2026",
  "13 March 2026",
  "13 March 2026",
  "13 March 2026",
  "13 March 2026",
];

export type BatchDetail = {
  subjects: SubjectInfo[];
  teachers: Teacher[];
  demoVideos: DemoVideo[];
  includes: string[];
  subjectsLine: string;
};

function examKey(exam: string): keyof typeof SUBJECT_SETS {
  if (exam === "JEE") return "JEE";
  if (exam === "NEET") return "NEET";
  return "GENERIC";
}

export function getBatchDetail(batch: Batch): BatchDetail {
  const key = examKey(batch.exam);
  const subjects = SUBJECT_SETS[key];
  const neededFields =
    key === "JEE"
      ? (["Physics", "Chemistry", "Maths"] as Teacher["field"][])
      : key === "NEET"
      ? (["Physics", "Chemistry", "Biology"] as Teacher["field"][])
      : (["Physics", "Chemistry", "Maths", "Biology"] as Teacher["field"][]);
  const teachers = TEACHERS.filter((t) => neededFields.includes(t.field)).slice(0, 8);
  const demoVideos: DemoVideo[] = DEMO_TITLES.map((title, i) => ({
    title: title.replace("Rajwant Sir", "Faculty").replace("Rahul Dudi Sir", "Faculty"),
    type: "Only Video",
    by: "By Faculty",
    date: DEMO_DATES[i] + " 🕒 08:00 PM",
    thumb: DEMO_THUMBS[i],
  }));
  const subjectsLine = subjects.map((s) => s.name).join(", ");
  const includes = [
    "Course Duration: Bridge Course Start : 03 April 2026",
    "Syllabus Class Start : " + batch.startDate.replace("Started on ", ""),
    "Syllabus Class End : 31 January 2027",
    "Validity: 30 June 2028",
    "Mode of Lectures: Live Online",
    "Schedule: 2 Classes/Per day, Classes will be held for 5 days/per week",
    "Exam guidance at our PW Offline centers",
    "One-to-one emotional well-being support by PW Prerna counselors",
    "In-person support and helpdesk at PW Offline centers",
    "Subjects: " + subjectsLine + ".",
  ];
  return { subjects, teachers, demoVideos, includes, subjectsLine };
}

export const NAV_LINKS = [
  "Study",
  "Batches",
  "All Classes",
  "All Tests",
  "Khazana",
  "Community",
  "Pi Pro",
];

export const SITE = {
  name: "NEXUS Learning",
  logo: "https://nexuslearnings.ai.studio/logo.png",
  tagline: "India's leading online learning platform for JEE, NEET & more.",
};
