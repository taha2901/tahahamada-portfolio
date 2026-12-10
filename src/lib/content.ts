import projectsData from "@/data/projects.json";
import servicesData from "@/data/services.json";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

type Bi = { en: string; ar: string };
export const pick = (l: Locale, en?: string, ar?: string) => (l === "ar" ? ar || en : en) ?? "";

export type GalleryItem = {
  src: string;
  caption_en?: string;
  caption_ar?: string;
  orientation?: "portrait" | "landscape";
  group_en?: string;
  group_ar?: string;
};

export type BrowserScreen = {
  src: string;
  labelEn: string;
  labelAr: string;
  path?: string;
  captionEn?: string;
  captionAr?: string;
};

export type Project = {
  slug: string;
  title: string;
  titleAr?: string;
  shortTitle?: string;
  shortTitleAr?: string;
  description: string;
  descriptionAr?: string;
  detailDescription?: string;
  detailDescriptionAr?: string;
  category: "Mobile" | "Desktop" | "Web";
  techStack: string[];
  images: string[];
  coverAr?: string;
  browserPreview?: boolean;
  browserScreens?: BrowserScreen[];
  client?: string;
  clientAr?: string;
  imageCaptions?: string[];
  imageCaptionsAr?: string[];
  gallery?: GalleryItem[];
  phoneFrame?: boolean;
  coverFit?: string;
  coverBackground?: string;
  imageFit?: string;
  badge?: string;
  githubUrl?: string;
  privateRepo?: boolean;
  apkUrl?: string;
  videoUrl?: string;
  liveDemoUrl?: string;
  role?: string;
  roleAr?: string;
  status?: string;
  statusAr?: string;
  overview?: string;
  overviewAr?: string;
  problemSolved?: string;
  problemSolvedAr?: string;
  challenges?: string;
  challengesAr?: string;
  demoNote?: string;
  demoNoteAr?: string;
  keyFeatures?: string[];
  keyFeaturesAr?: string[];
  stats?: { label: string; labelAr?: string; value: string }[];
  techHighlights?: { title: string; titleAr?: string; body: string; bodyAr?: string }[];
  techGroups?: { label: string; labelAr?: string; items: string[] }[];
};

export const projects = projectsData as unknown as Project[];
export const featuredSlugs = ["san-united", "elmester", "almofid-center", "sofrety", "beitna", "sallax", "e-learning", "pos-system"];
export const featured = featuredSlugs.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
export const archive = projects.filter((p) => !featuredSlugs.includes(p.slug));

export const projectName = (p: Project, l: Locale) =>
  pick(l, p.shortTitle, p.shortTitleAr) || pick(l, p.title, p.titleAr).split(" — ")[0].split(" (")[0];
export const projectTagline = (p: Project, l: Locale) => {
  const t = pick(l, p.title, p.titleAr);
  return t.includes(" — ") ? t.split(" — ").slice(1).join(" — ") : "";
};

export const services = servicesData as { title: string; titleAr: string; description: string; descriptionAr: string }[];

export const profile = {
  name: { en: "Taha Hamada", ar: "طه حمادة" },
  fullName: { en: "Eng. Taha Hamada", ar: "م. طه حمادة" },
  role: { en: "Flutter & Web Developer (Flutter · Next.js)", ar: "مطوّر Flutter وويب (Flutter · Next.js)" },
  email: "tahahamada2901@gmail.com",
  phone: "+20 106 125 7703",
  whatsapp: "https://wa.me/201061257703",
  github: "https://github.com/taha2901",
  linkedin: "https://www.linkedin.com/in/taha-hamada",
  location: { en: "Riyadh, Saudi Arabia", ar: "الرياض، السعودية" },
  site: "https://tahahamada.vercel.app",
};

export const appStore = [
  { name: "Yama Vet", url: "https://apps.apple.com/app/id6476448659", note: { en: "Veterinary clinic app", ar: "تطبيق عيادة بيطرية" } },
  { name: "Yama Admin", url: "https://apps.apple.com/app/id6477798681", note: { en: "Admin companion app", ar: "تطبيق الإدارة المصاحب" } },
];

export const experience: { period: Bi; title: Bi; org: string; place: Bi; points: Bi[] }[] = [
  {
    period: { en: "Sep 2024 — Present", ar: "سبتمبر 2024 — الآن" },
    title: { en: "Flutter Developer", ar: "مطوّر Flutter" },
    org: "Arrow Tech",
    place: { en: "Remote", ar: "عن بُعد" },
    points: [
      { en: "Build and maintain cross-platform Flutter apps for Android and iOS from one shared codebase.", ar: "بناء وصيانة تطبيقات Flutter لأندرويد و iOS من كود واحد مشترك." },
      { en: "REST integration over Dio with interceptors, central error handling and token refresh.", ar: "ربط REST بـ Dio مع interceptors ومعالجة أخطاء مركزية وتجديد التوكن." },
      { en: "Firebase Auth, Firestore and Storage with real-time sync and offline support.", ar: "Firebase Auth و Firestore و Storage مع مزامنة لحظية ودعم الأوفلاين." },
      { en: "Shipped Yama Vet and Yama Admin to the App Store, from build config to post-release fixes.", ar: "نشر Yama Vet و Yama Admin على App Store، من إعداد البيلد لحد إصلاحات ما بعد الإصدار." },
    ],
  },
  {
    period: { en: "2024 — Present", ar: "2024 — الآن" },
    title: { en: "Freelance Flutter & Web Developer", ar: "مطوّر Flutter وويب فريلانس" },
    org: "Independent",
    place: { en: "Riyadh & Remote", ar: "الرياض وعن بُعد" },
    points: [
      { en: "Designed and engineered the 2026 official trilingual corporate platform for San United General Contracting (Next.js 16, 41 case studies, 367-unit fleet registry, Technical SEO & GEO).", ar: "تصميم وتطوير النسخة الرسمية 2026 لموقع شركة سان المتحدة للمقاولات العامة (Next.js 16، 41 دراسة حالة، سجل 367 معدة، وتجهيز Technical SEO وGEO)." },
      { en: "Delivered Flutter client systems end to end: Almofid Center (Windows), Elmester (tutor & parents), and retail POS.", ar: "تسليم أنظمة Flutter لعملاء من الأول للآخر: سنتر المفيد (ويندوز)، المستر (مدرس وأولياء أمور)، ونظام POS." },
      { en: "Own the product from requirements and architecture to signed store releases or Vercel production deployments.", ar: "مسؤول عن المنتج من المتطلبات والمعمارية لحد النسخة الموقّعة أو النشر الفعلي على Vercel." },
    ],
  },
];

export const education = {
  degree: { en: "B.Sc. Computer Science", ar: "بكالوريوس علوم الحاسب" },
  school: { en: "Faculty of Computers & Information, Assiut University", ar: "كلية الحاسبات والمعلومات، جامعة أسيوط" },
  period: "2020 — 2024",
  grade: { en: "Grade: Very Good", ar: "التقدير: جيد جداً" },
};

export const stack: { label: Bi; items: string[] }[] = [
  { label: { en: "Mobile & Desktop", ar: "الموبايل والديسكتوب" }, items: ["Flutter", "Dart", "Material 3 & Cupertino", "Responsive / Adaptive UI", "Windows Desktop (MSIX)", "Arabic RTL"] },
  { label: { en: "Web & SEO", ar: "الويب والـ SEO" }, items: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Technical SEO & GEO"] },
  { label: { en: "State & Backend", ar: "الحالة والباك إند" }, items: ["Bloc / Cubit", "Clean Architecture", "Firebase (Auth, Firestore, FCM)", "Supabase", "REST / Dio", "SQLite / Hive"] },
  { label: { en: "Ship & Tooling", ar: "النشر والأدوات" }, items: ["App Store & Google Play", "Vercel & Static Export", "JSON-LD & Search Console", "Git & GitHub", "Stripe / Payments", "Maps & Location"] },
];

export const process: { title: Bi; body: Bi }[] = [
  { title: { en: "Understand", ar: "الفهم" }, body: { en: "A short call to pin down users, screens and the one thing the app must do well.", ar: "مكالمة قصيرة نحدد فيها المستخدمين والشاشات والحاجة الأهم اللي المشروع لازم يعملها صح." } },
  { title: { en: "Model", ar: "التخطيط" }, body: { en: "Data model, API contract and state design before a single screen is built.", ar: "تصميم الداتا وعقد الـ API وهيكل الحالة والصفحات قبل ما أكتب أول سطر كود." } },
  { title: { en: "Build", ar: "التنفيذ" }, body: { en: "Weekly builds or live preview URLs you can test directly. No black box.", ar: "نسخة كل أسبوع أو رابط معاينة حي تجربه بنفسك. مفيش حاجة مستخبية." } },
  { title: { en: "Ship", ar: "الإطلاق" }, body: { en: "Signed store release or production deployment with SEO, security headers, and post-launch support.", ar: "نسخة موقّعة على المتاجر أو إطلاق فعلي بـ SEO وهيدرز أمان ومتابعة بعد الإطلاق." } },
];

export const dict = {
  en: {
    nav: { work: "Work", services: "Services", about: "About", contact: "Contact" },
    available: "Available for new projects · Flutter & Next.js",
    heroA: "Flutter apps & web",
    heroB: "built for real business.",
    heroSub:
      "Flutter & Web Developer (Flutter · Next.js) based in Riyadh. I ship cross-platform mobile and Windows apps — including two live on the App Store — alongside high-performance corporate web platforms engineered for Technical SEO and GEO.",
    seeWork: "See the work",
    getInTouch: "Start a project",
    localTime: "Local time in Riyadh",
    based: "Based in",
    relocate: "Open to on-site & remote",
    stats: [
      ["2+", "years shipping Flutter & Web"],
      ["20", "projects delivered"],
      ["2", "apps on the App Store"],
      ["11", "installable builds"],
    ],
    selected: "Selected work",
    selectedNote: "Flagship web platforms, client systems, and mobile products with full write-ups.",
    readCase: "Read case study",
    visitLive: "Visit Live Site",
    clientLabel: "Client",
    archive: "More projects",
    archiveNote: "Smaller builds, experiments and earlier work.",
    all: "All",
    year: "Type",
    stackCol: "Stack",
    links: "Links",
    code: "Code",
    live: "Visit Live Site",
    apk: "APK",
    video: "Demo video",
    privateRepo: "Private repo",
    published: "Live on the App Store",
    servicesTitle: "What I can do for you",
    processTitle: "How a project runs",
    aboutTitle: "About",
    aboutA:
      "I'm Eng. Taha Hamada, a Flutter & Web Developer (Flutter · Next.js) with a Computer Science degree from Assiut University, based in Riyadh. I care about the engineering users rely on without noticing: clean data layers, real-time sync across devices, fast static-exported Next.js platforms, and search-ready technical SEO.",
    aboutB:
      "Most of my work is for real clients with real constraints — from a First-Grade Saudi contracting company's trilingual 2026 corporate platform (san-united.com) to a 26-screen Windows tutoring centre system, a live tutor-and-parents app, and retail POS software. I build in Arabic RTL and English with the same care.",
    experienceTitle: "Experience",
    educationTitle: "Education",
    stackTitle: "Toolbox",
    contactTitle: "Have an app or website in mind?",
    contactSub: "Tell me what you're building. I usually reply within a day.",
    form: { name: "Your name", email: "Email", type: "Project type", msg: "What are you building?", send: "Send message", sent: "Opening your email app…" },
    types: ["Mobile app", "Corporate website", "Desktop app", "Other"],
    downloadCv: "Download CV",
    cvAr: "Arabic CV",
    backHome: "All work",
    problem: "The problem",
    overview: "How it's built",
    highlights: "Engineering notes",
    features: "Key features",
    challenges: "Hard parts",
    role: "My role",
    status: "Status",
    category: "Platform",
    gallery: "Screens",
    numbers: "By the numbers",
    tryIt: "Try it",
    next: "Next project",
    footer: "Designed and built by Eng. Taha Hamada with Next.js.",
    cat: { Mobile: "Mobile", Desktop: "Desktop", Web: "Web" } as Record<string, string>,
  },
  ar: {
    nav: { work: "الأعمال", services: "الخدمات", about: "عني", contact: "تواصل" },
    available: "متاح لمشاريع جديدة · Flutter و Next.js",
    heroA: "تطبيقات Flutter ومواقع ويب",
    heroB: "بتشغّل بيزنس حقيقي.",
    heroSub:
      "مطوّر تطبيقات Flutter ومواقع ويب (Flutter · Next.js) مقيم في الرياض. أبني تطبيقات موبايل وويندوز متعددة المنصات — منها تطبيقين على App Store — بالإضافة إلى مواقع شركات احترافية عالية الأداء ومُهيّأة بالكامل للـ Technical SEO وGEO.",
    seeWork: "شوف الأعمال",
    getInTouch: "ابدأ مشروعك",
    localTime: "الوقت دلوقتي في الرياض",
    based: "مقيم في",
    relocate: "متاح أونسايت وريموت",
    stats: [
      ["2+", "سنين خبرة في Flutter وويب"],
      ["20", "مشروع تم تسليمه"],
      ["2", "تطبيق على App Store"],
      ["11", "نسخة قابلة للتثبيت"],
    ],
    selected: "أعمال مختارة",
    selectedNote: "منصات ويب مؤسسية، أنظمة لعملاء، وتطبيقات موبايل — كل مشروع بشرح كامل.",
    readCase: "اقرأ التفاصيل",
    visitLive: "زيارة الموقع الحي",
    clientLabel: "العميل",
    archive: "مشاريع تانية",
    archiveNote: "مشاريع أصغر وتجارب وشغل أقدم.",
    all: "الكل",
    year: "النوع",
    stackCol: "التقنيات",
    links: "روابط",
    code: "الكود",
    live: "زيارة الموقع الحي",
    apk: "APK",
    video: "فيديو ديمو",
    privateRepo: "كود خاص",
    published: "منشور على App Store",
    servicesTitle: "أقدر أعملك إيه",
    processTitle: "المشروع بيمشي إزاي",
    aboutTitle: "عني",
    aboutA:
      "أنا م. طه حمادة، مطوّر Flutter وويب (Flutter · Next.js) مقيم في الرياض وخريج حاسبات ومعلومات جامعة أسيوط. بهتم بالتفاصيل الهندسية اللي المستخدم بيعتمد عليها بدون ما ياخد باله: معمارية نضيفة، مزامنة لحظية، مواقع شركات فائقة السرعة بـ Next.js، وتجهيز قوي لمحركات البحث والذكاء الاصطناعي.",
    aboutB:
      "أغلب شغلي لعملاء حقيقيين بقيود حقيقية: من تطوير النسخة الرسمية 2026 لموقع شركة سان المتحدة للمقاولات العامة (san-united.com) بـ 3 لغات، لسنتر تعليمي شغال على 26 شاشة ويندوز، لتطبيق مدرس وأولياء أمور، لنظام كاشير POS. وبشتغل بالعربي RTL والإنجليزي بنفس الاهتمام.",
    experienceTitle: "الخبرة",
    educationTitle: "التعليم",
    stackTitle: "الأدوات",
    contactTitle: "عندك فكرة تطبيق أو موقع؟",
    contactSub: "احكيلي بتبني إيه. غالباً برد في نفس اليوم.",
    form: { name: "اسمك", email: "الإيميل", type: "نوع المشروع", msg: "بتبني إيه؟", send: "ابعت الرسالة", sent: "بيفتح تطبيق الإيميل…" },
    types: ["تطبيق موبايل", "موقع شركة", "برنامج ديسكتوب", "حاجة تانية"],
    downloadCv: "تحميل السيرة الذاتية",
    cvAr: "السيرة بالإنجليزي",
    backHome: "كل الأعمال",
    problem: "المشكلة",
    overview: "اتبنى إزاي",
    highlights: "ملاحظات هندسية",
    features: "أهم المميزات",
    challenges: "الأجزاء الصعبة",
    role: "دوري",
    status: "الحالة",
    category: "المنصة",
    gallery: "الشاشات",
    numbers: "بالأرقام",
    tryIt: "جرّبه",
    next: "المشروع اللي بعده",
    footer: "تصميم وتنفيذ م. طه حمادة بـ Next.js.",
    cat: { Mobile: "موبايل", Desktop: "ديسكتوب", Web: "ويب" } as Record<string, string>,
  },
};
export type Dict = (typeof dict)["en"];

/**
 * CV links live on Google Drive so the file can be replaced without a redeploy:
 * in Drive, right-click the PDF → File information → Manage versions → Upload new version.
 * The link stays the same. Leave a value empty to fall back to the PDF in /public.
 */
const driveCv = {
  en: "https://drive.google.com/file/d/11oK2oPTvN5LAfN0hZA4jXY9sPvoUwkHL/view?usp=sharing",
  ar: "",
};
export const cv = {
  en: driveCv.en || "/Taha-Hamada-CV.pdf",
  ar: driveCv.ar || "/Taha-Hamada-CV-AR.pdf",
};
