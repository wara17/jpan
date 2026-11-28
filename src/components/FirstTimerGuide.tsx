import { apps, arrivalSteps, etiquette, moneyTips } from "@/lib/guide";
import PreflightChecklist from "./PreflightChecklist";
import { SiteFooter, SiteHeader } from "./SiteHeader";

const sections = [
  { id: "checklist", label: "✅ ก่อนบิน" },
  { id: "arrival", label: "🛬 วันแรกที่นาริตะ" },
  { id: "etiquette", label: "🙇 มารยาท" },
  { id: "apps", label: "📱 แอป" },
  { id: "money", label: "💴 เงิน" },
];

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto mt-10 max-w-5xl scroll-mt-16 px-4">
      <h2 className="mb-1 text-lg font-bold text-slate-900">{title}</h2>
      {intro && <p className="mb-4 text-sm text-slate-500">{intro}</p>}
      {children}
    </section>
  );
}

export default function FirstTimerGuide() {
  return (
    <div className="min-h-dvh w-full bg-gradient-to-b from-sky-50 via-white to-sky-50">
      <SiteHeader />

      {/* jump links */}
      <nav className="sticky top-0 z-[1100] mt-4 border-b border-sky-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-sky-100"
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <Section
        id="checklist"
        title="✅ เช็กลิสต์ก่อนบิน"
        intro="เรียงตามเวลาที่ควรทำ ติ๊กไปเรื่อยๆ ได้ — ข้อที่ห้ามลืมที่สุดคือ Visit Japan Web และพาสปอร์ต"
      >
        <PreflightChecklist />
      </Section>

      <Section
        id="arrival"
        title="🛬 วันแรกที่นาริตะ ทีละขั้น"
        intro="ลงเครื่อง 07:30 น. → ฝากกระเป๋าที่โรงแรม ~10:30 น. (มีเวลาเผื่อประมาณ 2 ชม. ไม่ต้องรีบ)"
      >
        <ol className="space-y-3">
          {arrivalSteps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-700 text-xs font-bold text-white">
                {i + 1}
              </span>
              <div className="flex-1 rounded-2xl border border-sky-100 bg-white p-3.5 shadow-sm shadow-sky-50">
                <p className="text-sm font-bold text-slate-800">{step.title}</p>
                <p className="mt-1 text-sm text-slate-600">{step.detail}</p>
                {step.tip && <p className="mt-1.5 text-xs text-slate-400">💡 {step.tip}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="etiquette" title="🙇 มารยาทพื้นฐานในญี่ปุ่น" intro="คนญี่ปุ่นไม่ค่อยตักเตือนตรงๆ รู้ไว้จะได้ไม่เผลอทำ">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {etiquette.map((group) => (
            <div key={group.title} className="rounded-2xl border border-sky-100 bg-white p-4 shadow-sm shadow-sky-50">
              <h3 className="mb-3 text-sm font-bold text-sky-800">
                {group.icon} {group.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {group.items.map((item, i) => (
                  <li key={i} className="space-y-1">
                    {item.do && (
                      <p className="flex gap-2 text-slate-700">
                        <span className="text-emerald-600">✔</span>
                        {item.do}
                      </p>
                    )}
                    {item.dont && (
                      <p className="flex gap-2 text-slate-700">
                        <span className="text-rose-500">✘</span>
                        {item.dont}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="apps" title="📱 แอปที่ควรมี" intro="ลงให้ครบก่อนบิน — 3 อันแรกจำเป็นที่สุด">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <div
              key={app.name}
              className={`rounded-2xl border bg-white p-4 shadow-sm shadow-sky-50 ${
                app.essential ? "border-sky-300" : "border-sky-100"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-800">
                  {app.icon} {app.name}
                </h3>
                {app.essential && (
                  <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-700">จำเป็น</span>
                )}
              </div>
              <p className="mt-1.5 text-sm text-slate-600">{app.use}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="money" title="💴 เรื่องเงิน" intro="ญี่ปุ่นยังใช้เงินสดมากกว่าที่คิด — พกทั้งเงินสดและบัตร">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {moneyTips.map((tip) => (
            <div key={tip.title} className="flex gap-3 rounded-2xl border border-sky-100 bg-white p-4 shadow-sm shadow-sky-50">
              <span className="text-2xl">{tip.icon}</span>
              <div>
                <h3 className="text-sm font-bold text-slate-800">{tip.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{tip.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <p className="mx-auto mt-8 max-w-5xl px-4 pb-10 text-xs text-slate-400">
        ข้อมูล ณ พฤศจิกายน 2569 กฎและบริการบางอย่างอาจเปลี่ยน ควรเช็กเรื่องสำคัญ (วีซ่า, Visit Japan Web, สัมภาระ) จากแหล่งทางการอีกครั้งก่อนเดินทาง
      </p>

      <SiteFooter />
    </div>
  );
}
