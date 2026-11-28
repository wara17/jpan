"use client";

import { useSyncExternalStore } from "react";
import { preflightChecklist } from "@/lib/guide";

const STORAGE_KEY = "japan-way-preflight-checked";
const EVENT = "preflight-checked-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function readRaw(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

function parse(raw: string): Record<string, boolean> {
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export default function PreflightChecklist() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "{}");
  const checked = parse(raw);

  function toggle(id: string) {
    const next = { ...checked, [id]: !checked[id] };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable: nothing to persist
    }
    window.dispatchEvent(new Event(EVENT));
  }

  const total = preflightChecklist.reduce((n, g) => n + g.items.length, 0);
  const done = preflightChecklist.reduce((n, g) => n + g.items.filter((i) => checked[`${g.id}-${i.id}`]).length, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-sky-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${(done / total) * 100}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-slate-600">
          เสร็จแล้ว {done}/{total}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {preflightChecklist.map((group) => (
          <div key={group.id} className="rounded-2xl border border-sky-100 bg-white p-4 shadow-sm shadow-sky-50">
            <h3 className="mb-3 text-sm font-bold text-sky-800">⏰ {group.when}</h3>
            <ul className="space-y-2.5">
              {group.items.map((item) => {
                const id = `${group.id}-${item.id}`;
                return (
                  <li key={id}>
                    <label className="flex cursor-pointer items-start gap-2.5 text-sm">
                      <input
                        type="checkbox"
                        checked={!!checked[id]}
                        onChange={() => toggle(id)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
                      />
                      <span>
                        <span className={checked[id] ? "text-slate-400 line-through" : "text-slate-700"}>
                          {item.text}
                        </span>
                        {item.tip && <span className="mt-0.5 block text-xs text-slate-400">💡 {item.tip}</span>}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-400">ติ๊กแล้วบันทึกไว้ในเครื่องนี้ แต่ละคนติ๊กของตัวเองได้</p>
    </div>
  );
}
