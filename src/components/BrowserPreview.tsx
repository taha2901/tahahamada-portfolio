"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/lib/content";
import { Arrow } from "./bits";

export type BrowserScreen = {
  src: string;
  labelEn: string;
  labelAr: string;
  path?: string;
  captionEn?: string;
  captionAr?: string;
};

type InteractiveProps = {
  url: string;
  locale: Locale;
  screens: BrowserScreen[];
  title: string;
  priority?: boolean;
};

export function BrowserPreview({ url, locale, screens, title, priority }: InteractiveProps) {
  const defaultIdx = locale === "ar" && screens.length > 1 && screens[1].path?.startsWith("/ar") ? 1 : 0;
  const [active, setActive] = useState(defaultIdx);
  const current = screens[active] ?? screens[0];
  const displayUrl = current.path ? `${url.replace(/\/$/, "")}${current.path}` : url;
  const visitLabel = locale === "ar" ? "زيارة الموقع الحي" : "Visit Live Site";
  const liveLabel = locale === "ar" ? "مباشر" : "Live";

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper-2 shadow-sm">
      {/* Desktop Browser Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper px-3.5 py-2.5 sm:px-4" dir="ltr">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-500/80" />
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener"
          className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-paper-2 px-3 py-1 font-mono text-[11px] text-ink-2 transition-colors hover:border-ink/40 hover:text-ink sm:max-w-md"
        >
          <LockIcon />
          <span className="truncate">{displayUrl.replace(/^https?:\/\//, "")}</span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[9.5px] font-medium text-emerald-700 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            {liveLabel}
          </span>
        </a>

        <a
          href={url}
          target="_blank"
          rel="noopener"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
        >
          {visitLabel} <Arrow className="size-3" />
        </a>
      </div>

      {/* Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1220]">
        <Image
          key={current.src}
          src={current.src}
          alt={`${title} — ${locale === "ar" ? current.labelAr : current.labelEn}`}
          fill
          priority={priority}
          sizes="(min-width: 1152px) 1100px, 100vw"
          className="object-cover object-top transition-opacity duration-300"
        />
      </div>

      {/* Interactive Screen Switcher + Caption */}
      {screens.length > 1 && (
        <div className="flex flex-col gap-3 border-t border-line bg-paper px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={locale === "ar" ? "شاشات الموقع" : "Site previews"}>
            {screens.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  i === active
                    ? "bg-ink text-paper"
                    : "border border-line bg-paper-2 text-ink-2 hover:border-ink/40 hover:text-ink"
                }`}
              >
                {locale === "ar" ? s.labelAr : s.labelEn}
              </button>
            ))}
          </div>
          {(current.captionEn || current.captionAr) && (
            <p className="text-xs text-muted sm:text-end">
              {locale === "ar" ? current.captionAr || current.captionEn : current.captionEn}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

type CardMockupProps = {
  src: string;
  alt: string;
  displayUrl: string;
  priority?: boolean;
};

/** Compact desktop browser frame for the Selected Work flagship card (non-interactive so it sits cleanly inside a Link). */
export function BrowserCardMockup({ src, alt, displayUrl, priority }: CardMockupProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper shadow-sm">
      <div className="flex items-center gap-2 border-b border-line bg-paper px-3 py-2" dir="ltr">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-rose-400/75" />
          <span className="size-2 rounded-full bg-amber-400/75" />
          <span className="size-2 rounded-full bg-emerald-500/75" />
        </div>
        <div className="mx-auto flex min-w-0 max-w-[260px] flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-paper-2 px-2.5 py-0.5 font-mono text-[10px] text-ink-2">
          <LockIcon />
          <span className="truncate">{displayUrl}</span>
          <span className="size-1.5 shrink-0 rounded-full bg-emerald-500" />
        </div>
        <span className="w-8 shrink-0" aria-hidden />
      </div>
      <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-[#0c1220]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3 shrink-0 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
    </svg>
  );
}
