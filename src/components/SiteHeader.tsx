"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { tripMeta } from "@/lib/itinerary";
import LangSwitch from "./LangSwitch";

const tabs = [
  { href: "/", label: "📅 แผนเที่ยว" },
  { href: "/guide", label: "🧭 คู่มือมือใหม่" },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="winter-header relative overflow-hidden bg-gradient-to-br from-sky-700 via-sky-500 to-cyan-300 px-6 pb-14 pt-10 text-center text-white">
      <div className="snowfall" aria-hidden />
      <div className="absolute right-3 top-3 z-10">
        <LangSwitch current="th" />
      </div>
      <p className="relative text-xs font-semibold tracking-[0.3em] text-sky-100">❄ แผนการท่องเที่ยวฤดูหนาว ❄</p>
      <h1 className="relative mt-2 text-3xl font-bold tracking-tight drop-shadow-sm sm:text-4xl">{tripMeta.title}</h1>
      <p className="relative mt-3 inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium ring-1 ring-white/40 backdrop-blur">
        {tripMeta.dateRange} · {tripMeta.nights} คืน
      </p>
      <nav className="relative mx-auto mt-5 flex w-fit gap-1 rounded-full bg-sky-900/30 p-1 ring-1 ring-white/30 backdrop-blur">
        {tabs.map((t) => {
          const active = pathname === t.href;
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                active ? "bg-white text-sky-800 shadow" : "text-white hover:bg-white/15"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-gradient-to-r from-sky-700 to-sky-500 py-5 text-center text-sm font-medium tracking-wide text-white">
      ❄ ขอให้เดินทางปลอดภัยและมีความสุข! ❄
    </footer>
  );
}
