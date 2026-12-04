import Link from "next/link";

/** TH / EN pill. The English page is a document for immigration; Thai is the full planner. */
export default function LangSwitch({ current }: { current: "th" | "en" }) {
  const base = "rounded-full px-2.5 py-1 text-xs font-bold transition-colors";
  return (
    <div className="flex gap-0.5 rounded-full bg-sky-900/30 p-0.5 ring-1 ring-white/30 backdrop-blur print:hidden">
      <Link href="/" className={`${base} ${current === "th" ? "bg-white text-sky-800" : "text-white hover:bg-white/15"}`}>
        TH
      </Link>
      <Link href="/en" className={`${base} ${current === "en" ? "bg-white text-sky-800" : "text-white hover:bg-white/15"}`}>
        EN
      </Link>
    </div>
  );
}
