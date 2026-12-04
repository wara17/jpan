import { contactsEn, daysEn, flightsEn, hotelEn, tripEn } from "@/lib/itinerary-en";
import LangSwitch from "./LangSwitch";

function Card({ title, jp, children }: { title: string; jp: string; children: React.ReactNode }) {
  return (
    <section className="break-inside-avoid rounded-2xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-50 print:shadow-none">
      <h2 className="mb-3 flex items-baseline gap-2 text-sm font-bold uppercase tracking-wide text-sky-800">
        {title}
        <span className="text-xs font-medium normal-case tracking-normal text-slate-400">{jp}</span>
      </h2>
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-2 py-1 text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-800">{value}</dd>
    </div>
  );
}

export default function EnglishItinerary() {
  return (
    <div lang="en" className="min-h-dvh w-full bg-gradient-to-b from-sky-50 via-white to-sky-50 print:bg-white">
      <header className="relative bg-gradient-to-br from-sky-700 via-sky-500 to-cyan-300 px-6 pb-8 pt-10 text-center text-white print:bg-none print:pb-2 print:pt-2 print:text-slate-900">
        <div className="absolute right-3 top-3">
          <LangSwitch current="en" />
        </div>
        <p className="text-xs font-semibold tracking-[0.3em] text-sky-100 print:text-slate-500">TRAVEL ITINERARY · 旅行日程</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Tokyo &amp; Kamakura, Japan</h1>
        <p className="mt-3 inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium ring-1 ring-white/40 print:ring-slate-300">
          {tripEn.dates} · {tripEn.length} · Purpose: {tripEn.purpose}
        </p>
      </header>

      <p lang="th" className="mx-auto mt-4 max-w-3xl px-4 text-center text-xs text-slate-500 print:hidden">
        หน้านี้สำหรับเปิดให้เจ้าหน้าที่ ตม. หรือโรงแรมดู — กด TH ด้านบนเพื่อกลับไปหน้าแผนเที่ยวภาษาไทย
      </p>

      <main className="mx-auto mt-4 grid max-w-3xl grid-cols-1 gap-4 px-4 pb-10">
        <Card title="Purpose of Visit" jp="渡航目的">
          <dl>
            <Row label="Purpose" value={`${tripEn.purpose} (観光)`} />
            <Row label="Stay" value={`${tripEn.dates} (${tripEn.length})`} />
            <Row label="Destinations" value="Tokyo and Kamakura (day trip)" />
          </dl>
        </Card>

        <Card title="Travelers" jp="旅行者">
          <ol className="space-y-1 text-sm font-medium text-slate-800">
            {tripEn.travelers.map((name, i) => (
              <li key={name}>
                {i + 1}. {name}
              </li>
            ))}
          </ol>
          <p className="mt-2 text-xs text-slate-500">Nationality: Thai · Travelling together as a group of {tripEn.travelers.length}</p>
        </Card>

        <Card title="Accommodation" jp="宿泊先">
          <dl>
            <Row label="Hotel" value={hotelEn.name} />
            <Row label="Address" value={hotelEn.address} />
            <Row label="Tel" value={hotelEn.tel} />
            <Row label="Stay" value={hotelEn.stay} />
          </dl>
        </Card>

        <Card title="Flights" jp="航空便">
          <div className="grid gap-4 sm:grid-cols-2">
            {flightsEn.map((f) => (
              <div key={f.flight} className="rounded-xl bg-sky-50/70 p-3 print:bg-white print:ring-1 print:ring-slate-200">
                <p className="text-xs font-bold uppercase text-sky-700">{f.label}</p>
                <p className="mt-1 text-sm font-bold text-slate-800">{f.flight}</p>
                <p className="text-sm text-slate-700">{f.route}</p>
                <p className="mt-1 text-xs text-slate-500">Depart: {f.depart}</p>
                <p className="text-xs text-slate-500">Arrive: {f.arrive}</p>
                <p className="text-xs text-slate-500">{f.terminal}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Day-by-Day Plan" jp="旅程">
          <div className="space-y-4">
            {daysEn.map((d) => (
              <div key={d.day} className="break-inside-avoid">
                <p className="mb-1.5 text-sm font-bold" style={{ color: d.color }}>
                  Day {d.day} · {d.date} — {d.title}
                </p>
                <ul className="space-y-0.5 border-l-2 pl-3" style={{ borderColor: d.color }}>
                  {d.items.map(([time, text]) => (
                    <li key={time + text} className="flex gap-3 text-sm">
                      <span className="w-11 shrink-0 font-semibold tabular-nums text-slate-500">{time}</span>
                      <span className="text-slate-800">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Contacts" jp="連絡先">
          <dl>
            {contactsEn.map(([label, value]) => (
              <Row key={label} label={label} value={value} />
            ))}
          </dl>
        </Card>

        <p className="text-center text-xs italic text-slate-500">
          This is a personal tourism itinerary. Flight tickets and hotel confirmation can be presented separately on request.
        </p>
      </main>
    </div>
  );
}
