import React, { useState } from "react";
import { Calculator, Info, Search, FlaskConical, CircleDot } from "lucide-react";

export default function HLBResultMeter() {
  const [em1Name, setEm1Name] = useState("Span 80");
  const [em1Hlb, setEm1Hlb] = useState<number | "">(4.3);
  const [em1Pct, setEm1Pct] = useState<number | "">(40);

  const [em2Name, setEm2Name] = useState("Tween 80");
  const [em2Hlb, setEm2Hlb] = useState<number | "">(15);
  const [em2Pct, setEm2Pct] = useState<number | "">(60);

  const [searchQuery, setSearchQuery] = useState("");

  const staticEmulsifiers = [
    { name: "Span 80 (Sorbitan Monooleate)", hlb: 4.3, usage: "عامل استحلاب W/O ذوبان بالطور الزيتي" },
    { name: "Span 60 (Sorbitan Monostearate)", hlb: 4.7, usage: "مستحلب W/O شمعي مساعد" },
    { name: "Span 40 (Sorbitan Monopalmitate)", hlb: 6.7, usage: "مستحلب W/O" },
    { name: "Span 20 (Sorbitan Monolaurate)", hlb: 8.6, usage: "مستحلب معتدل O/W" },
    { name: "Tween 80 (Polyoxyethylene Sorbitan)", hlb: 15.0, usage: "مستحلب رئيسي قوي O/W مائي" },
    { name: "Tween 60 (Polyoxyethylene Monostearate)", hlb: 14.9, usage: "مستحلب O/W" },
    { name: "Tween 40", hlb: 15.6, usage: "مستحلب مائي O/W" },
    { name: "Tween 20", hlb: 16.7, usage: "مستحلب مائي قوي O/W ولحل العطور" },
    { name: "Lanette O (Cetearyl Alcohol)", hlb: 10.0, usage: "شمع استحلاب مساعد ومثخن ممتاز" },
    { name: "SLS (بودرة تكسابون كيميائية)", hlb: 40.0, usage: "مشتت أنيوني قوي جداً O/W" },
    { name: "GMS (Glyceryl Monostearate)", hlb: 3.8, usage: "مستحلب W/O شمعي لضبط تماسك الكريمات" },
  ];

  const filteredEmulsifiers = staticEmulsifiers.filter(
    e => 
      e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.usage.includes(searchQuery)
  );

  // Math variables
  const h1 = Number(em1Hlb) || 0;
  const p1 = Number(em1Pct) || 0;
  const h2 = Number(em2Hlb) || 0;
  const p2 = Number(em2Pct) || 0;

  const totalPct = p1 + p2;
  const combinedHlb = totalPct > 0 ? (h1 * p1 + h2 * p2) / totalPct : 0;
  const isOW = combinedHlb > 7;

  // Percentage safe mapping for translation graphic representation
  const progressPercent = Math.min(100, Math.max(0, (combinedHlb / 20) * 100));

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 mb-2 flex items-center gap-2">
        🧮 حاسبة رقم HLB المتكاملة للمستحلبات التجميلية
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Input Fields */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-100">
            <span className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <Calculator className="w-5 h-5" />
            </span>
            <div>
              <h4 className="font-black text-sm text-slate-900">حساب توازن المستحلب المختار</h4>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">أدخل المكونات ونسب مئويتها لحصاد رقم HLB الطور</p>
            </div>
          </div>

          <div className="space-y-3">
            
            {/* Emulsifier 1 */}
            <div className="p-4 bg-emerald-50/15 border border-emerald-100/30 rounded-xl space-y-2.5">
              <p className="text-xs font-black text-emerald-800">المستحلب الأول 🏷️</p>
              <div className="grid grid-cols-3 gap-2">
                <input 
                  type="text" 
                  value={em1Name} 
                  onChange={(e) => setEm1Name(e.target.value)}
                  placeholder="الاسم" 
                  className="col-span-1.5 p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-medium outline-none text-slate-800"
                />
                <input 
                  type="number" 
                  value={em1Hlb} 
                  onChange={(e) => setEm1Hlb(e.target.value === "" ? "" : Number(e.target.value))}
                  placeholder="رقم HLB" 
                  className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-bold font-mono outline-none text-slate-800"
                  step="0.1"
                />
                <input 
                  type="number" 
                  value={em1Pct} 
                  onChange={(e) => setEm1Pct(e.target.value === "" ? "" : Number(e.target.value))}
                  placeholder="النسبة (%)" 
                  className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-bold font-mono outline-none text-slate-800"
                />
              </div>
            </div>

            {/* Emulsifier 2 */}
            <div className="p-4 bg-amber-50/15 border border-amber-100/30 rounded-xl space-y-2.5">
              <p className="text-xs font-black text-amber-800 font-bold">المستحلب الثاني 🏷️</p>
              <div className="grid grid-cols-3 gap-2">
                <input 
                  type="text" 
                  value={em2Name} 
                  onChange={(e) => setEm2Name(e.target.value)}
                  placeholder="الاسم" 
                  className="col-span-1.5 p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-medium outline-none text-slate-800"
                />
                <input 
                  type="number" 
                  value={em2Hlb} 
                  onChange={(e) => setEm2Hlb(e.target.value === "" ? "" : Number(e.target.value))}
                  placeholder="رقم HLB" 
                  className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-bold font-mono outline-none text-slate-800"
                  step="0.1"
                />
                <input 
                  type="number" 
                  value={em2Pct} 
                  onChange={(e) => setEm2Pct(e.target.value === "" ? "" : Number(e.target.value))}
                  placeholder="النسبة (%)" 
                  className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-bold font-mono outline-none text-slate-800"
                />
              </div>
            </div>

          </div>

          {totalPct !== 100 && totalPct > 0 && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-[10px] text-red-800 font-bold leading-normal">
              ⚠️ مجموع نسب المستحلبين = {totalPct}%، ينصح بأن يكون المجموع 100% دوماً (أثقل صياغة خصف الكيلومتر).
            </div>
          )}
        </div>

        {/* Right Output Meter Card */}
        <div className="bg-slate-950 p-6 rounded-2xl text-slate-200 border border-slate-800 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-black text-zinc-440 tracking-wider">التقرير الفني لموازنة الاستحلاب:</h4>
            
            {/* Big HLB number Display */}
            <div className="text-center py-6">
              <p className="text-5xl font-black text-white font-mono tracking-tight">
                {combinedHlb.toFixed(2)}
              </p>
              <p className="text-[11.5px] font-bold text-amber-500 mt-2">رقم توازن المستحلب الكلي المزدوج</p>
            </div>

            {/* Slider visual scale meter (0 to 20) */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] text-zinc-500 font-black">
                <span>0.0 (كاره للماء - W/O)</span>
                <span>10.0 (معتدل)</span>
                <span>20.0 (محب للماء - O/W)</span>
              </div>
              <div className="relative h-6 bg-slate-900 border border-slate-800 rounded-full overflow-visible">
                {/* 7 boundary divider */}
                <div className="absolute left-[35%] top-0 bottom-0 w-0.5 bg-zinc-700/60 z-10" title="حد الـ 7 الفاصل لمستحلب O/W و W/O"></div>
                {/* Colored scale fill */}
                <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-600/40 via-yellow-500/15 to-emerald-600/40 rounded-full" style={{ width: "100%" }}></div>
                
                {/* Sliding Target Pointer Icon */}
                <div 
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 text-amber-400 font-black transition-all duration-300"
                  style={{ left: `${progressPercent}%` }}
                >
                  <CircleDot className="w-5 h-5 fill-slate-950 animate-bounce" />
                </div>
              </div>
            </div>

            {/* Application Diagnose text */}
            <div className={`p-4 rounded-xl border font-semibold text-xs leading-relaxed ${
              isOW 
                ? "bg-emerald-950/40 border-emerald-800/20 text-emerald-300" 
                : "bg-amber-950/40 border-amber-800/20 text-amber-300"
            }`}>
              <span className="font-black text-white text-sm block mb-1">
                {isOW ? "✅ مستحلب زيت في ماء (Oil-in-Water)" : "⚠️ مستحلب ماء في زيت (Water-in-Oil)"}
              </span>
              {isOW 
                ? `المزيج ملائم لصياغة الكريمات واللوشن والأقنعة خفيفة قوام التبخر، سهلة الشطف المائي وتناسب البشرة الدهنية العادية بمثابة غسيل نضر.` 
                : `المزيج مخصص للمستحضرات المقاومة للبلل مثل كريمات الوقاية الأساسية الثقيلة، مراهم العزل وحروق الطفل المحيطية بالدهن الغني.`
              }
            </div>

          </div>
        </div>

      </div>

      {/* Emulsifiers Reference search directory */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h4 className="text-base font-black text-slate-900 border-r-4 border-amber-500 pr-3.5 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-amber-500" />
            الدليل الكيميائي لثوابت HLB للمواد التجميلية
          </h4>
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="🔍 ابحث عن مستحلب..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 hover:border-amber-500 text-xs font-semibold text-slate-800 rounded-xl outline-none"
            />
          </div>
        </div>

        <div className="border border-slate-100 rounded-xl overflow-hidden shadow-xs">
          <table className="w-full text-right text-xs font-semibold collapse-table">
            <thead>
              <tr className="bg-slate-900 text-white text-[11px] font-black">
                <th className="p-3">اسم المستحلب القياسي بالفورمولا</th>
                <th className="p-3 text-center">رقم HLB غريفيين</th>
                <th className="p-3">طبيعة الاستخدام والذوبان الكوزميتيكي</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150">
              {filteredEmulsifiers.map((e, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-3 font-bold text-slate-900">{e.name}</td>
                  <td className="p-3 text-center font-bold font-mono">
                    <span className="px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-100 rounded-md text-[11px] inline-block font-bold">
                      {e.hlb}
                    </span>
                  </td>
                  <td className="p-3 text-slate-500">{e.usage}</td>
                </tr>
              ))}
              {filteredEmulsifiers.length === 0 && (
                <tr>
                  <td colSpan={3} className="p-6 text-center text-slate-400 font-bold">عذراً، لم نعثر على أي مستحلب يطابق بحثك.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
