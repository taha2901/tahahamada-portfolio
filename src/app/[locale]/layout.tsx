import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Instrument_Serif, Geist, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import { dict, education, isLocale, locales, profile, type Locale } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const body = Geist({ subsets: ["latin"], variable: "--font-body" });
const code = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-code" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-arabic" });

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = dict[locale];
  const title = `${profile.fullName[locale]} · ${profile.role[locale]}`;
  return {
    metadataBase: new URL(profile.site),
    title: { default: title, template: `%s · ${profile.name[locale]}` },
    description: t.heroSub,
    authors: [{ name: profile.fullName.en, url: profile.site }],
    keywords: [
      "Taha Hamada",
      "Eng. Taha Hamada",
      "طه حمادة",
      "Flutter Developer",
      "Next.js Developer",
      "Flutter & Web Developer",
      "Riyadh Flutter Developer",
      "Corporate Web Platforms",
      "San United General Contracting",
      "san-united.com",
      "Technical SEO",
      "GEO",
    ],
    alternates: { canonical: `/${locale}`, languages: { en: "/en", ar: "/ar" } },
    verification: {
      google: "U7-Gmlfa6cBm9CfTH_xNSIbWx0ZdWDri5rPSSOBIHUs",
      other: {
        "msvalidate.01": "48BA2CAB031DD6A544A35CCC4FA28004",
      },
    },
    openGraph: {
      title,
      description: t.heroSub,
      url: `${profile.site}/${locale}`,
      siteName: profile.fullName[locale],
      images: ["/images/taha.jpg"],
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
    },
    twitter: { card: "summary_large_image", title, description: t.heroSub, images: ["/images/taha.jpg"] },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

function buildJsonLd(locale: Locale) {
  const site = profile.site;
  const personId = `${site}/#person`;
  const websiteId = `${site}/#website`;
  const sanUnitedId = "https://www.san-united.com/#platform-2026";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.fullName.en,
        alternateName: [profile.name.en, profile.name.ar, profile.fullName.ar],
        jobTitle: profile.role.en,
        description: dict[locale].heroSub,
        url: site,
        image: `${site}/images/taha.jpg`,
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Riyadh",
          addressCountry: "SA",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education.school.en,
        },
        sameAs: [profile.linkedin, profile.github, site],
        knowsAbout: [
          "Flutter",
          "Dart",
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Technical SEO",
          "Generative Engine Optimization (GEO)",
          "Corporate Web Platforms",
          "Firebase",
          "Supabase",
          "Clean Architecture",
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": sanUnitedId,
        name: "San United General Contracting — Official Corporate Platform (2026)",
        alternateName: "شركة سان المتحدة للمقاولات العامة — الموقع الرسمي (2026)",
        url: "https://www.san-united.com",
        mainEntityOfPage: `${site}/${locale}/work/san-united`,
        image: `${site}/images/san-united/01-hero-en.png`,
        datePublished: "2026",
        inLanguage: ["ar", "en", "fr"],
        description:
          "Official 2026 trilingual corporate web platform (Arabic RTL, English, French) for San United General Contracting, a First-Grade classified Saudi general contractor — built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, 41 engineering case studies, 367-unit fleet registry, QHSE & 18 ISO/EFQM accreditations, Technical SEO & GEO.",
        creator: { "@id": personId },
        author: { "@id": personId },
        keywords: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Static Export, Vercel, Technical SEO, GEO, San United General Contracting",
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: `${profile.fullName[locale]} — ${profile.role[locale]}`,
        url: site,
        inLanguage: ["en", "ar"],
        description: dict[locale].heroSub,
        author: { "@id": personId },
        publisher: { "@id": personId },
        hasPart: [
          { "@id": sanUnitedId },
          {
            "@type": "CreativeWork",
            name: "San United General Contracting Case Study",
            url: `${site}/${locale}/work/san-united`,
            sameAs: "https://www.san-united.com",
            creator: { "@id": personId },
          },
        ],
      },
    ],
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const jsonLd = buildJsonLd(locale);
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning className={`${serif.variable} ${body.variable} ${code.variable} ${arabic.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh font-sans text-[15px] leading-relaxed">
        <div className="grain" aria-hidden />
        <Nav locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
