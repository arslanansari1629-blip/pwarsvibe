// NEXUS Learning — cloned data layer
//
// Batch data is sourced from the live API:
//   https://nexuslearnings.ai.studio/api/batches?limit=100&page=1
//
// The All Batches listing fetches that endpoint at runtime (via /api/batches).
// When the host has network egress (e.g. Vercel) it returns the full live set;
// otherwise it falls back to FALLBACK_BATCHES below (the 20 batches that the
// original /pw page displayed), which carry the real API field values.

const IMG = "https://static.pw.live/5eb393ee95fab7468a79d189/ADMIN/";

export const API_URL =
  "https://nexuslearnings.ai.studio/api/batches?limit=100&page=1";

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
  byName: string;
  exam: string;
  language: string;
  photo: string;
  amount: number;
  start_date: string;
  end_date: string;
  slug: string;
  isOffline: boolean;
  filters: FilterTag[];
};

// ---- 20 batches mirrored from the source /pw listing (real API values) ----
export const FALLBACK_BATCHES: Batch[] = [
  { id: "698ad3519549b300a5e1cc6a", name: "Arjuna JEE 2027", byName: "For IIT-JEE Aspirants", exam: "JEE", language: "Hinglish", photo: IMG + "bb464a1b-1525-48df-8c4e-a7e607038bf7.jpeg", amount: 2399, start_date: "13 Apr 2026", end_date: "01 Jul 2028", slug: "arjuna-jee-2027-243495", isOffline: false },
  { id: "6779345c20fa0756e4a7fd08", name: "Lakshya JEE 2027", byName: "For JEE Aspirants", exam: "JEE", language: "Hinglish", photo: IMG + "840830ff-b6f8-41c0-b969-f7f31bad92db.jpeg", amount: 1499, start_date: "26 Mar 2026", end_date: "01 Jul 2027", slug: "lakshya-jee-2027-181537", isOffline: false },
  { id: "698ad35209494b495cfcc9c4", name: "Prayas 2027", byName: "For IIT-JEE Aspirants", exam: "", language: "Hinglish", photo: IMG + "6a95f5ca-dd0c-47a2-b208-02c695c0f037.png", amount: 1499, start_date: "22 Apr 2026", end_date: "01 Jul 2027", slug: "prayas-2027-746901", isOffline: false },
  { id: "697cddabf050baa08837223e", name: "PARISHRAM 2027 (Class 12th)", byName: "For Class 12th CBSE students", exam: "", language: "Hinglish", photo: IMG + "503428a1-41c2-4251-88b3-aa816ec9cffc.png", amount: 2200, start_date: "23 Apr 2026", end_date: "01 Apr 2027", slug: "parishram-2027--class-12th--570280", isOffline: false },
  { id: "69897f0a4c12aeb013d4ea52", name: "Yakeen 2027", byName: "For NEET Aspirants", exam: "", language: "Hinglish", photo: IMG + "ae0f6c39-5c61-443e-8645-862da0d70c41.png", amount: 3499, start_date: "15 Apr 2026", end_date: "01 Jul 2027", slug: "yakeen-2027-995984", isOffline: false },
  { id: "6ad06016c385d2692cc98989", name: "Caiib Fastrack + MCQ Batch Dec 2026 with Test Series", byName: "This batch is ideal for CAIIB aspirants preparing for the Dec 2026 examination.", exam: "", language: "Hinglish", photo: IMG + "8df420d4-26ed-45b7-86d4-82c2b547779c.png", amount: 2799, start_date: "28 Oct 2027", end_date: "01 Aug 2048", slug: "caiib-fastrack---mcq-batch-dec-2026-with-test-series-555604", isOffline: false },
  { id: "68bfffbee313bed3a8b9ace2", name: "Super 1500 GATE 2028 Batch - (Hinglish) - Civil", byName: "Targeted Batch For GATE Aspirants", exam: "", language: "Hinglish", photo: IMG + "bb464a1b-1525-48df-8c4e-a7e607038bf7.jpeg", amount: 1500, start_date: "27 Sep 2027", end_date: "31 Mar 2028", slug: "super-1500-gate-2028-batch----hinglish----civil-066693", isOffline: false },
  { id: "6aec60ded15c522d06b54294", name: "Uday Maharashtra (Class 11th) 2028", byName: "Targeted Batch for Class 11th Maharashtra Board Student", exam: "", language: "Bilingual", photo: IMG + "e48dc546-9465-41f3-b0b2-99617f6cd67e.png", amount: 3700, start_date: "19 Jul 2027", end_date: "31 May 2028", slug: "uday-maharashtra--class-11th--2028-159190", isOffline: false },
  { id: "6aec6630c85bbe1d22845704", name: "NEEV 2028 (Class 9th) Maharashtra", byName: "Targeted Batch for Class 9th Maharashtra Board Student", exam: "", language: "Bilingual", photo: IMG + "6cce7056-e3c5-4681-9447-14f068d3f4ba.png", amount: 3200, start_date: "27 Jun 2027", end_date: "31 May 2028", slug: "neev-2028--class-9th--maharashtra-542760", isOffline: false },
  { id: "6ae08ddac5c318ccf9d4cff2", name: "Pragati 2 PUC 2028", byName: "Targeted Batch for 2nd PUC", exam: "", language: "Kannada", photo: IMG + "dbd1dca6-01dd-4dc4-b8f2-de6d6e7f3442.png", amount: 3499, start_date: "15 Jun 2027", end_date: "01 Jun 2028", slug: "pragati-2-puc-2028-645619", isOffline: false },
  { id: "6aca0b5618a51d79e757e94f", name: "Select 360 - Mains Test Series 2027 (हिंदी)", byName: "Mains Test Series Select 360", exam: "", language: "Hindi", photo: IMG + "4b33881b-8568-4cd2-b5fb-2b8ec7fa29ee.png", amount: 250, start_date: "14 Jun 2027", end_date: "30 Sep 2027", slug: "select-360---mains-test-series-2027--हिंदी--737763", isOffline: false },
  { id: "6ae093f37b4fd9488a1d7e51", name: "Yakeen NEET Kannada 2028", byName: "Targeted Batch for Karnataka NEET Aspirants", exam: "NEET", language: "Kannada", photo: IMG + "22f65496-15eb-4ba8-8323-3278a6d13bf0.png", amount: 3999, start_date: "08 Jun 2027", end_date: "01 Jun 2028", slug: "yakeen-neet-kannada-2028-998187", isOffline: false },
  { id: "6ad1f45141e7cf0749ae68f5", name: "Parishram Maharashtra HSC 2028", byName: "Targeted Batch for 12th Maharashtra Board Students", exam: "", language: "Bilingual", photo: IMG + "de04a34e-9fe2-4ab5-8c0d-87881350dd85.png", amount: 3800, start_date: "18 May 2027", end_date: "31 May 2028", slug: "parishram-maharashtra-hsc-2028-461408", isOffline: false },
  { id: "6ae0a2a961306a7635da8950", name: "Arjuna KCET 2028", byName: "Targeted Batch for Karnataka 1st PUC Aspirants", exam: "", language: "Kannada", photo: IMG + "5d0d7746-d13e-4a4a-aa14-f3e44d4b0c98.png", amount: 3499, start_date: "11 May 2027", end_date: "01 Jun 2028", slug: "arjuna-kcet-2028-522678", isOffline: false },
  { id: "6ae0ad7db2129ee42f36153f", name: "Khadgam AP 10th Class 2028", byName: "Targeted Batch for Andhra Pradesh Class 10th 2028 Aspirants", exam: "", language: "Telugu", photo: IMG + "c4471e97-2c41-4ba9-a3ab-becf44d3b699.png", amount: 1999, start_date: "10 May 2027", end_date: "01 Jun 2027", slug: "khadgam-ap-10th-class-2028-358253", isOffline: false },
  { id: "6ae0aa9c1d682c0977acd5ff", name: "Khadgam TG 10th Class 2028", byName: "Targeted Batch for Telangana Class 10th 2028 Aspirants", exam: "", language: "Telugu", photo: IMG + "2fd6a9f1-6b02-455c-84b6-e9887e0cb5d1.png", amount: 1999, start_date: "10 May 2027", end_date: "31 May 2027", slug: "khadgam-tg-10th-class-2028-209945", isOffline: false },
  { id: "6acf358e070222b2b3b66b8a", name: "UDAY Power Batch Target 2029 1.2 (FSA12AB27)", byName: "UDAY Power Batch Target 2029 1.2 (FSA12AB27)", exam: "", language: "Hinglish", photo: IMG + "69e6176b-8080-40d6-b231-de35e8675184.jpg", amount: 5000, start_date: "03 May 2027", end_date: "01 Apr 2029", slug: "uday-power-batch-target-2029-1-2--fsa12ab27--496075", isOffline: false },
  { id: "6ace093c7f34f9fab31cf0cd", name: "UDAY Power Batch Target 2028 1.1 (FSA11AB27)", byName: "UDAY Power Batch Target 2028 1.1 (FSA11AB27)", exam: "", language: "Hinglish", photo: IMG + "db61de9a-0770-444b-a9e1-952410110f00.jpg", amount: 5000, start_date: "03 May 2027", end_date: "01 Apr 2028", slug: "uday-power-batch-target-2028-1-1--fsa11ab27--628401", isOffline: false },
  { id: "6ad31fce7d9f2b9f4bc34ee6", name: "Udaan Gujarati 2028", byName: "Udaan (Class 10th) Gujarati 2028", exam: "", language: "Gujrati", photo: IMG + "fc8c5052-6fa2-4ff3-901a-a35cfa018dca.png", amount: 3300, start_date: "27 Apr 2027", end_date: "01 Jun 2028", slug: "udaan-gujarati-2028-739302", isOffline: false },
  { id: "6ad1ee7964c37506fc6196b7", name: "Udaan 2028 (Class 10th) Maharashtra", byName: "Targeted Batch for 10th Maharashtra Board Students", exam: "", language: "Bilingual", photo: IMG + "4bda495f-4da0-465c-9bcf-487860ec2e42.png", amount: 4000, start_date: "26 Apr 2027", end_date: "31 May 2028", slug: "udaan-2028--class-10th--maharashtra-685550", isOffline: false },
].map((b) => ({ ...b, filters: deriveFilters(b) }));

// ---- Map the upstream API shape into our Batch type ----
type ApiBatch = {
  id: string;
  batch_id?: string;
  name: string;
  byName?: string;
  exam?: string;
  language?: string;
  photo?: string;
  amount?: number;
  start_date?: string;
  end_date?: string;
  slug?: string;
  isOffline?: boolean;
};

function deriveFilters(b: {
  exam: string;
  name: string;
  isOffline: boolean;
}): FilterTag[] {
  const f = new Set<FilterTag>(["All"]);
  f.add(b.isOffline ? "Offline" : "Online");
  const t = (b.exam + " " + b.name).toLowerCase();
  if (b.exam === "JEE" || /jee|kcet|eapcet|mht-cet/.test(t)) f.add("JEE");
  if (b.exam === "NEET" || t.includes("neet")) f.add("NEET");
  if (t.includes("gate")) f.add("GATE");
  if (/upsc|prelims|mains|civil services/.test(t)) f.add("UPSC");
  if (t.includes("olympiad")) f.add("Olympiad");
  if (/class 11|11th|1st puc|inter 1st/.test(t)) f.add("Class 11");
  if (/class 12|12th|2nd puc|inter 2nd|hsc/.test(t)) f.add("Class 12");
  return Array.from(f);
}

export function normalizeBatch(a: ApiBatch): Batch {
  const id = a.batch_id || a.id;
  const base: Omit<Batch, "filters"> = {
    id,
    name: a.name,
    byName: a.byName || "",
    exam: a.exam || "",
    language: a.language || "",
    photo: a.photo || "",
    amount: a.amount || 0,
    start_date: a.start_date || "",
    end_date: a.end_date || "",
    slug: a.slug || "",
    isOffline: !!a.isOffline,
  };
  return { ...base, filters: deriveFilters(base) };
}

// ---- Paginated fetch: streams the full 14,719-batch catalogue ----
export type BatchesPage = {
  batches: Batch[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  source: "live" | "fallback";
};

export const PAGE_LIMIT = 100;

export async function fetchPage(
  page = 1,
  limit = PAGE_LIMIT
): Promise<BatchesPage> {
  try {
    const url = `https://nexuslearnings.ai.studio/api/batches?limit=${limit}&page=${page}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("upstream error");
    const json = await res.json();
    const batches = (json.batches as ApiBatch[]).map(normalizeBatch);
    return {
      batches,
      total: json.total ?? batches.length,
      page: json.page ?? page,
      limit: json.limit ?? limit,
      hasMore: json.hasMore ?? false,
      source: "live",
    };
  } catch {
    // No egress (e.g. local sandbox): serve the baked-in real batches on page 1.
    if (page === 1) {
      return {
        batches: FALLBACK_BATCHES,
        total: FALLBACK_BATCHES.length,
        page: 1,
        limit,
        hasMore: false,
        source: "fallback",
      };
    }
    return { batches: [], total: 0, page, limit, hasMore: false, source: "fallback" };
  }
}

export async function fetchBatches(): Promise<{
  batches: Batch[];
  source: "live" | "fallback";
}> {
  const p = await fetchPage(1);
  return { batches: p.batches, source: p.source };
}

export async function getBatchById(id: string): Promise<Batch | undefined> {
  const { batches } = await fetchBatches();
  return batches.find((b) => b.id === id);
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
const DEMO_DATES = ["13 March 2026", "13 March 2026", "13 March 2026", "13 March 2026", "13 March 2026", "13 March 2026"];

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
    "Syllabus Class Start : " + (batch.start_date || ""),
    "Syllabus Class End : 31 January 2027",
    "Validity: " + (batch.end_date || "30 June 2028"),
    "Mode of Lectures: Live Online",
    "Schedule: 2 Classes/Per day, Classes will be held for 5 days/per week",
    "Exam guidance at our PW Offline centers",
    "One-to-one emotional well-being support by PW Prerna counselors",
    "In-person support and helpdesk at PW Offline centers",
    "Subjects: " + subjectsLine + ".",
  ];
  return { subjects, teachers, demoVideos, includes, subjectsLine };
}

export const NAV_LINKS = ["Study", "Batches", "All Classes", "All Tests", "Khazana", "Community", "Pi Pro"];

export const SITE = {
  name: "NEXUS Learning",
  logo: "https://nexuslearnings.ai.studio/logo.png",
  tagline: "India's leading online learning platform for JEE, NEET & more.",
};
