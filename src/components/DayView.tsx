"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { itinerary, mapStops, type Day, type LocatedActivity } from "@/lib/itinerary";
import { placePhotos } from "@/lib/photos";

const TripMap = dynamic(() => import("./TripMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-sm text-slate-500">กำลังโหลดแผนที่...</div>
  ),
});

type Selection = number | "all";

// ---- Selected day lives in the URL hash (#day-3 / #overview) so it can be shared and survives reloads.
// During the trip (5–9 Dec 2026, Japan time) the page opens on today's day by default.
const TRIP_START_JST = Date.UTC(2026, 11, 5) - 9 * 3600 * 1000; // 5 Dec 2026 00:00 in Tokyo
const HASH_EVENT = "trip-day-change";

function todayInTrip(): number | null {
  const dayIndex = Math.floor((Date.now() - TRIP_START_JST) / 86_400_000);
  return dayIndex >= 0 && dayIndex < itinerary.length ? dayIndex + 1 : null;
}

function readSelection(): string {
  const m = window.location.hash.match(/^#day-(\d)$/);
  if (m && itinerary.some((d) => d.day === Number(m[1]))) return m[1];
  if (window.location.hash === "#overview") return "all";
  return String(todayInTrip() ?? 1);
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener(HASH_EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(HASH_EVENT, onChange);
  };
}

function useSelectedDay(): [Selection, (s: Selection) => void] {
  const raw = useSyncExternalStore(subscribe, readSelection, () => "1");
  const selection: Selection = raw === "all" ? "all" : Number(raw);
  const select = (s: Selection) => {
    history.replaceState(null, "", s === "all" ? "#overview" : `#day-${s}`);
    window.dispatchEvent(new Event(HASH_EVENT));
  };
  return [selection, select];
}

const noopSubscribe = () => () => {};

/** Day number of "today" during the trip, or null (null on the server, so hydration stays consistent). */
function useTodayInTrip(): number | null {
  return useSyncExternalStore(noopSubscribe, todayInTrip, () => null);
}

// ---- helpers

function reservationBadgeClass(reservation: string) {
  return reservation === "ไม่ต้องจอง" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700";
}

function coverPhoto(day: Day) {
  const key =
    day.activities.find((a) => a.photo && a.photo !== "narita")?.photo ?? day.activities.find((a) => a.photo)?.photo;
  return key ? placePhotos[key] : undefined;
}

function mapsLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function shortTime(t: string) {
  return t.replace(" น.", "");
}

// ---- pieces

function DayTabs({ selection, onSelect }: { selection: Selection; onSelect: (s: Selection) => void }) {
  const today = useTodayInTrip();
  return (
    <div className="sticky top-0 z-[1100] -mx-4 border-b border-sky-100 bg-white/90 px-4 py-2 backdrop-blur">
      <div className="flex gap-2 overflow-x-auto pb-0.5">
        {itinerary.map((d) => {
          const active = selection === d.day;
          return (
            <button
              key={d.day}
              onClick={() => onSelect(d.day)}
              className={`flex shrink-0 flex-col items-center rounded-xl px-3 py-1.5 text-xs font-medium leading-tight transition-colors ${
                active ? "text-white shadow-sm" : "bg-sky-50 text-slate-600 hover:bg-sky-100"
              }`}
              style={active ? { backgroundColor: d.color } : undefined}
            >
              <span className="font-bold">
                วันที่ {d.day}
                {today === d.day && " · วันนี้"}
              </span>
              <span className={active ? "text-white/85" : "text-slate-400"}>
                {d.weekday.slice(0, 2)}. {d.date}
              </span>
            </button>
          );
        })}
        <button
          onClick={() => onSelect("all")}
          className={`flex shrink-0 items-center rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
            selection === "all" ? "bg-sky-700 text-white" : "bg-sky-50 text-slate-600 hover:bg-sky-100"
          }`}
        >
          🗺️ ภาพรวม
        </button>
      </div>
    </div>
  );
}

function DayHero({ day }: { day: Day }) {
  const photo = coverPhoto(day);
  const first = day.activities[0]?.time;
  const last = day.activities[day.activities.length - 1]?.time;
  const stops = mapStops(day).length;
  return (
    <div className="relative overflow-hidden rounded-2xl bg-sky-900 text-white shadow-md">
      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo.src} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />
      <div className="relative flex min-h-48 flex-col justify-end p-5 sm:min-h-56">
        <span
          className="mb-2 inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-bold"
          style={{ backgroundColor: day.color }}
        >
          วันที่ {day.day} · {day.weekday} {day.date}
        </span>
        <h3 className="text-2xl font-bold drop-shadow sm:text-3xl">{day.title}</h3>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {first && last && (
            <span className="rounded-full bg-white/20 px-2.5 py-1 backdrop-blur">
              🕐 {shortTime(first)}–{shortTime(last)}
            </span>
          )}
          <span className="rounded-full bg-white/20 px-2.5 py-1 backdrop-blur">📍 {stops} จุดเที่ยว</span>
          <span className="rounded-full bg-white/20 px-2.5 py-1 backdrop-blur">🚆 {day.transportLegs.length} ขาเดินทาง</span>
          <span className="rounded-full bg-white/20 px-2.5 py-1 font-semibold backdrop-blur">💰 {day.budget.total}</span>
          <a
            href="#day-map"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("day-map")?.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
            className="rounded-full bg-white px-2.5 py-1 font-semibold text-slate-800 lg:hidden"
          >
            🗺️ ดูแผนที่
          </a>
        </div>
      </div>
    </div>
  );
}

function Timeline({ day }: { day: Day }) {
  const stops = mapStops(day);
  return (
    <ol className="relative">
      {day.activities.map((a, i) => {
        const stopNo = stops.indexOf(a as LocatedActivity) + 1;
        const photo = a.photo ? placePhotos[a.photo] : undefined;
        const isLast = i === day.activities.length - 1;
        return (
          <li key={i} className="relative flex gap-3 pb-4">
            {/* time column */}
            <div className="w-12 shrink-0 pt-0.5 text-right text-xs font-bold tabular-nums text-slate-500">
              {shortTime(a.time)}
            </div>
            {/* rail + dot */}
            <div className="relative flex w-6 shrink-0 justify-center">
              {!isLast && <span className="absolute top-6 bottom-[-1rem] w-0.5 bg-sky-100" />}
              {stopNo > 0 ? (
                <span
                  className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-white"
                  style={{ backgroundColor: day.color }}
                >
                  {stopNo}
                </span>
              ) : (
                <span className="relative z-10 mt-1.5 h-3 w-3 rounded-full border-2 bg-white" style={{ borderColor: day.color }} />
              )}
            </div>
            {/* content */}
            <div
              className={`min-w-0 flex-1 ${
                stopNo > 0 ? "rounded-xl border border-sky-100 bg-white p-3 shadow-sm shadow-sky-50" : "pt-0.5"
              }`}
            >
              <div className="flex gap-3">
                <div className="min-w-0 flex-1">
                  <p className={`text-sm leading-snug text-slate-800 ${stopNo > 0 ? "font-semibold" : "font-medium"}`}>
                    {a.title}
                  </p>
                  {a.transportation && (
                    <p className="mt-0.5 text-xs text-slate-500">
                      🚉 {a.transportation}
                      {a.duration ? ` · ${a.duration}` : ""}
                    </p>
                  )}
                  {a.address && <p className="mt-0.5 truncate text-[11px] text-slate-400">{a.address}</p>}
                </div>
                {photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photo.src}
                    alt={a.title}
                    loading="lazy"
                    className="h-16 w-20 shrink-0 rounded-lg object-cover sm:h-20 sm:w-28"
                  />
                )}
              </div>
              {a.note && (
                <p className="mt-2 rounded-lg bg-orange-50 px-2.5 py-1.5 text-xs text-orange-800">
                  {a.mapsQuery ? "🍜" : "💡"} {a.note}
                </p>
              )}
              {(a.lat != null || a.mapsQuery) && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {a.lat != null && a.lng != null && (
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${a.lat},${a.lng}&travelmode=transit`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700 hover:bg-sky-100"
                    >
                      🧭 นำทาง
                    </a>
                  )}
                  {a.mapsQuery && (
                    <a
                      href={mapsLink(a.mapsQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-semibold text-orange-700 hover:bg-orange-100"
                    >
                      🍽️ หาร้านแถวนี้
                    </a>
                  )}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function TransportDetails({ day }: { day: Day }) {
  return (
    <details className="group rounded-xl border border-sky-100 bg-white shadow-sm shadow-sky-50">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-bold text-slate-800">
        <span>🚆 รถไฟ/ตั๋ววันนี้ ({day.transportLegs.length} ขา)</span>
        <span className="text-xs font-medium text-sky-700 group-open:hidden">ดูรายละเอียด ▾</span>
        <span className="hidden text-xs font-medium text-sky-700 group-open:inline">ซ่อน ▴</span>
      </summary>
      <div className="space-y-2 border-t border-sky-50 p-3">
        {day.transportLegs.map((leg, i) => (
          <div key={i} className="rounded-lg bg-sky-50/60 p-2.5 text-xs">
            <div className="flex items-start justify-between gap-2">
              <span className="font-semibold text-slate-800">{leg.mode}</span>
              <span
                className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium ${reservationBadgeClass(
                  leg.reservation,
                )}`}
              >
                {leg.reservation}
              </span>
            </div>
            <div className="mt-1.5 grid grid-cols-1 gap-y-1 text-slate-500 sm:grid-cols-2 sm:gap-x-2">
              <span>🕐 {leg.time}</span>
              <span>💴 {leg.price}</span>
              <span className="sm:col-span-2">🎫 {leg.ticket}</span>
            </div>
            {leg.note && <div className="mt-1.5 text-[11px] text-slate-400">{leg.note}</div>}
          </div>
        ))}
        <div className="grid grid-cols-2 gap-2 pt-1 text-xs sm:grid-cols-4">
          {[
            ["ค่าเดินทาง", day.budget.transport],
            ["ค่าเข้าชม", day.budget.entrance],
            ["ค่าอาหาร", day.budget.meals],
            ["รวม/คน", day.budget.total],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-sky-100 bg-white p-2">
              <div className="text-[10px] font-semibold uppercase text-slate-400">{label}</div>
              <div className="text-slate-700">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </details>
  );
}

function PrevNext({ day, onSelect }: { day: Day; onSelect: (s: Selection) => void }) {
  const prev = itinerary.find((d) => d.day === day.day - 1);
  const next = itinerary.find((d) => d.day === day.day + 1);
  const go = (d: number) => {
    onSelect(d);
    document.getElementById("daily-plan")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="grid grid-cols-2 gap-3">
      {prev ? (
        <button
          onClick={() => go(prev.day)}
          className="rounded-xl border border-sky-100 bg-white p-3 text-left text-xs shadow-sm hover:bg-sky-50"
        >
          <span className="text-slate-400">← วันที่ {prev.day}</span>
          <span className="mt-0.5 block font-semibold text-slate-700">{prev.title}</span>
        </button>
      ) : (
        <span />
      )}
      {next ? (
        <button
          onClick={() => go(next.day)}
          className="rounded-xl border border-sky-100 bg-white p-3 text-right text-xs shadow-sm hover:bg-sky-50"
        >
          <span className="text-slate-400">วันที่ {next.day} →</span>
          <span className="mt-0.5 block font-semibold text-slate-700">{next.title}</span>
        </button>
      ) : (
        <span />
      )}
    </div>
  );
}

function Overview({ onSelect }: { onSelect: (s: Selection) => void }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {itinerary.map((d) => {
        const photo = coverPhoto(d);
        return (
          <button
            key={d.day}
            onClick={() => onSelect(d.day)}
            className="flex overflow-hidden rounded-xl border border-sky-100 bg-white text-left shadow-sm hover:bg-sky-50"
          >
            {photo && (
              <div className="relative w-24 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            )}
            <div className="min-w-0 p-3">
              <span className="text-[11px] font-bold" style={{ color: d.color }}>
                วันที่ {d.day} · {d.weekday} {d.date}
              </span>
              <p className="text-sm font-semibold text-slate-800">{d.title}</p>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                {mapStops(d)
                  .map((a) => a.title)
                  .join(" · ")}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ---- main

export default function DayView() {
  const [selection, select] = useSelectedDay();
  const day = selection === "all" ? undefined : itinerary.find((d) => d.day === selection);

  return (
    <section id="daily-plan" className="mx-auto mt-10 max-w-5xl scroll-mt-2 px-4">
      <h2 className="mb-2 text-lg font-bold text-slate-900">📅 แผนการเดินทางรายวัน</h2>
      <DayTabs selection={selection} onSelect={select} />

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="min-w-0 space-y-4">
          {day ? (
            <>
              <DayHero day={day} />
              <TransportDetails day={day} />
              <Timeline day={day} />
              <PrevNext day={day} onSelect={select} />
            </>
          ) : (
            <Overview onSelect={select} />
          )}
        </div>

        <div id="day-map" className="scroll-mt-20 lg:sticky lg:top-20 lg:self-start">
          <div className="h-72 overflow-hidden rounded-2xl border border-sky-100 shadow-sm sm:h-96 lg:h-[calc(100vh-7rem)] lg:max-h-[640px]">
            <TripMap days={itinerary} activeDay={selection} />
          </div>
          <p className="mt-1.5 text-center text-[11px] text-slate-400">เลขบนหมุดตรงกับเลขในไทม์ไลน์ · กดหมุดเพื่อดูรูปและรายละเอียด</p>
        </div>
      </div>
    </section>
  );
}
