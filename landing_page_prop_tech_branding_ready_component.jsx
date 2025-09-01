import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Users, Rocket, LineChart, Shield, MessageSquare, Building, Star, Zap } from "lucide-react";

// ──────────────────────────────────────────────────────────────────────────────
// Quick Config — عدّل القيم دي وخلاص
// ──────────────────────────────────────────────────────────────────────────────
const cfg = {
  brandName: "PropTech Branding Bootcamp",
  cohortDates: "15 أكتوبر – 26 نوفمبر 2025",
  location: "أونلاين (Zoom)",
  ctaPrimaryLabel: "قدّم دلوقتي",
  ctaSecondaryLabel: "اتكلّم معانا واتساب",
  whatsappLink: "https://wa.me/201234567890?text=مهتم%20بـ%20PropTech%20Branding%20Bootcamp",
  applicationLink: "#apply", // ضع رابط الفورم
  guarantee: "ضمان استرداد 70% خلال أول 14 يوم لو حضرت ونفذت الواجبات وماحسّتش بقيمة.",
  pricing: {
    standard: { price: "6,900 EGP", features: ["حضور كل الجلسات المباشرة", "قوالب + ملفات جاهزة", "مراجعتان فرديتان"] },
    pro: { price: "9,900 EGP", tag: "الأكثر شيوعًا", features: ["كل ما في Standard", "جلسة Coaching أسبوعية", "مراجعة Landing + LQS"] },
    team: { price: "24,000 EGP", note: "حتى 5 أفراد", features: ["ورشة داخلية مخصّصة", "Slack/WhatsApp خاص", "جلسة KPI Setup"] },
  },
};

// ──────────────────────────────────────────────────────────────────────────────
// مكوّن رئيسي — جاهز للزرع في أي صفحة React/Next + Tailwind
// ──────────────────────────────────────────────────────────────────────────────
export default function LandingPropTechBranding() {
  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <header className="sticky top-0 z-30 backdrop-blur bg-slate-950/60 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building className="w-6 h-6 text-emerald-400"/>
            <span className="font-semibold">{cfg.brandName}</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> {cfg.cohortDates}</span>
            <span className="flex items-center gap-1"><Users className="w-4 h-4"/> {cfg.location}</span>
            <a href={cfg.applicationLink} className="px-4 py-2 rounded-2xl bg-emerald-500 text-slate-900 font-semibold hover:bg-emerald-400 transition">{cfg.ctaPrimaryLabel}</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent"/>
        <div className="max-w-7xl mx-auto px-4 pt-16 pb-14 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-right">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              براند PropTech يبيع بثقة — في 6 أسابيع
            </h1>
            <p className="mt-4 text-slate-300 text-lg">
              برنامج عملي للمسوّقين العقاريين وروّاد PropTech في مصر لبناء تموضع واضح، تجربة موثوقة، وقنوات نمو تخلّيك تكسب وسط زحمة السوق.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row-reverse gap-3 sm:justify-start">
              <a href={cfg.applicationLink} className="px-6 py-3 rounded-2xl bg-emerald-500 text-slate-900 font-bold hover:bg-emerald-400 transition text-center">
                <Zap className="inline w-5 h-5 ml-1"/> {cfg.ctaPrimaryLabel}
              </a>
              <a href={cfg.whatsappLink} className="px-6 py-3 rounded-2xl border border-white/20 hover:border-white/40 text-slate-200 text-center">
                <MessageSquare className="inline w-5 h-5 ml-1"/> {cfg.ctaSecondaryLabel}
              </a>
            </div>
            <div className="mt-4 text-sm text-slate-400 flex flex-col gap-1">
              <span className="flex items-center justify-end gap-2"><Shield className="w-4 h-4 text-emerald-400"/> {cfg.guarantee}</span>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.7, delay:0.1}} className="md:pl-10">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-2xl">
              <ul className="space-y-3">
                {[
                  "تموضع ورسائل تخلّي العميل يفهمك من أول نظرة",
                  "Landing + Listing UX تركز على الثقة والتحويل",
                  "SEO محلي + محتوى فيديو قصير يمتص الزحمة",
                  "Funnel واتساب + CRM يقفل الفرص بسرعة",
                  "Dashboard قياس: CAC/LTV/Share of Search",
                ].map((t, i) => (
                  <li key={i} className="flex items-center justify-end gap-3">
                    <span className="text-right">{t}</span>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400"/>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: <Shield className="w-6 h-6"/>, title: "ثقة حقيقية مش وعود", desc: "نظام إشارات موثوقية: توثيق، سياسات صور حقيقية، مراجعات، وSLAs." },
            { icon: <LineChart className="w-6 h-6"/>, title: "نمو قابل للقياس", desc: "قنوات محتوى وأداء مبنية على أرقام: CAC/LTV وShare of Search." },
            { icon: <Rocket className="w-6 h-6"/>, title: "إطلاق مُنظّم", desc: "GTM، PR، مؤثرين، وشراكات مطوّرين بأسلوب step-by-step." },
          ].map((b, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-end gap-3 text-emerald-400">{b.icon}<h3 className="font-bold">{b.title}</h3></div>
              <p className="mt-2 text-slate-300 text-sm text-right">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LEARN */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-extrabold text-right">ماذا ستتعلّم</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {[
            "Value Proposition + Positioning Map",
            "Brand Narrative + Messaging House",
            "Visual Identity + Design for Trust",
            "Landing & Listing Wireframes",
            "Local SEO + Content Map + Reels",
            "WhatsApp Funnel + CRM Playbook",
            "Dashboard: CAC/LTV/NPS/LQS",
            "GTM + PR + Influencers + Partnerships",
          ].map((item, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-end gap-3">
              <span className="text-right">{item}</span>
              <Star className="w-5 h-5 text-emerald-400"/>
            </div>
          ))}
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-extrabold text-right">نتائج ملموسة بعد البرنامج</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: "80+", label: "LQS لصفحة عقار" },
            { value: "< 5 د", label: "أول رد واتساب" },
            { value: "3", label: "حملات اختبار لايف" },
            { value: "+40", label: "NPS مستهدف" },
          ].map((kpi, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
              <div className="text-3xl font-extrabold text-emerald-400">{kpi.value}</div>
              <div className="mt-1 text-slate-300 text-sm">{kpi.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CURRICULUM SNAPSHOT */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-extrabold text-right">منهج مختصر 6 أسابيع</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6 text-right">
          {[
            { w:1, items:["تشخيص 360 + خطة 30/60/90","ICP + مقابلات + Value Map","Positioning + Narrative"]},
            { w:2, items:["هوية + Design for Trust","Landing/Listing UX","Local SEO + محتوى + Reels"]},
            { w:3, items:["WhatsApp Funnel + CRM","Dashboard + A/B","GTM + PR + Pitch Day"]},
          ].map((col, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="font-bold text-emerald-400">الأسبوع {col.w}</h3>
              <ul className="mt-3 space-y-2">
                {col.items.map((it, idx)=>(
                  <li key={idx} className="flex items-center justify-end gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400"/>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-extrabold text-right">الأسعار</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {/* Standard */}
          <PricingCard title="Standard" price={cfg.pricing.standard.price} features={cfg.pricing.standard.features} />
          {/* Pro */}
          <PricingCard title="Pro" price={cfg.pricing.pro.price} features={cfg.pricing.pro.features} tag={cfg.pricing.pro.tag} highlight />
          {/* Team */}
          <PricingCard title={`Team (${cfg.pricing.team.note})`} price={cfg.pricing.team.price} features={cfg.pricing.team.features} />
        </div>
        <div className="mt-6 text-center">
          <a href={cfg.applicationLink} className="inline-block px-8 py-3 rounded-2xl bg-emerald-500 text-slate-900 font-bold hover:bg-emerald-400 transition">{cfg.ctaPrimaryLabel}</a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-extrabold text-right">الأسئلة الشائعة</h2>
        <div className="mt-6 space-y-4">
          {faq.map((f, i)=>(
            <details key={i} className="group border border-white/10 rounded-xl p-4 bg-white/5">
              <summary className="cursor-pointer font-semibold flex items-center justify-between">
                <span className="ml-3">{f.q}</span>
                <span className="text-emerald-400">+</span>
              </summary>
              <p className="mt-2 text-slate-300 text-sm leading-7">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-400 text-slate-900 p-8 text-right shadow-2xl">
          <h3 className="text-2xl font-extrabold">جاهز تبني براند PropTech الناس تثق فيه؟</h3>
          <p className="mt-2">سجّل دلوقتي وخد مكانك في كوهورت {cfg.cohortDates}. المقاعد محدودة.</p>
          <div className="mt-4 flex flex-col sm:flex-row-reverse gap-3 sm:justify-start">
            <a href={cfg.applicationLink} className="px-6 py-3 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition text-center">{cfg.ctaPrimaryLabel}</a>
            <a href={cfg.whatsappLink} className="px-6 py-3 rounded-2xl border border-slate-900/30 text-slate-900 text-center">{cfg.ctaSecondaryLabel}</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} {cfg.brandName}. كل الحقوق محفوظة.
      </footer>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// مكوّن مساعدة: بطاقة التسعير
// ──────────────────────────────────────────────────────────────────────────────
function PricingCard({ title, price, features, tag, highlight = false }:{ title:string; price:string; features:string[]; tag?:string; highlight?:boolean }){
  return (
    <div className={`relative rounded-2xl p-6 border ${highlight ? "border-emerald-400 bg-emerald-400/10" : "border-white/10 bg-white/5"}`}>
      {tag && (
        <div className="absolute -top-3 left-3 right-3 mx-auto w-max px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-slate-900">{tag}</div>
      )}
      <div className="text-right">
        <h3 className="font-extrabold text-lg">{title}</h3>
        <div className="mt-1 text-3xl font-extrabold text-emerald-400">{price}</div>
      </div>
      <ul className="mt-4 space-y-2">
        {features.map((f, i)=>(
          <li key={i} className="flex items-center justify-end gap-2 text-sm text-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400"/>{f}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// FAQ نص جاهز — عدّل بحرية
// ──────────────────────────────────────────────────────────────────────────────
const faq = [
  { q: "هل البرنامج مناسب للمبتدئين؟", a: "مناسب لأي شخص عنده أساسيات تسويق ويركّز على العقار. هنبدأ بالتشخيص ثم نبني التموضع والهوية والقنوات خطوة بخطوة." },
  { q: "أونلاين ولا حضوري؟", a: "الكوهورت الحالي أونلاين عبر Zoom مع تسجيلات متاحة 14 يوم بعد كل جلسة." },
  { q: "ما المطلوب مني؟", a: "حضور فعّال، تنفيذ واجبات قصيرة أسبوعيًا، وتجهيز مشروع Capstone لشركتك أو منتجك." },
  { q: "هل في دعم بعد الكورس؟", a: "نعم — قروب مجتمع وتجمّعات مراجعة أسبوعية اختيارية لمدة شهر بعد التخرج." },
  { q: "سياسة الاسترداد؟", a: "{cfg.guarantee}" },
];
