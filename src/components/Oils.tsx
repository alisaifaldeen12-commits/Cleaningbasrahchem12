import React, { useState } from "react";
import { OILS_DATA } from "../data";
import { 
  Flame, 
  Droplet,
  Shuffle, 
  HelpCircle, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRightLeft
} from "lucide-react";

export default function Oils() {
  const [searchQuery, setSearchQuery] = useState("");
  const [oilA, setOilA] = useState("");
  const [oilB, setOilB] = useState("");
  const [mixingResult, setMixingResult] = useState<{
    status: "success" | "warn" | "danger" | "idle";
    title: string;
    body: string;
  }>({ status: "idle", title: "", body: "" });

  // Get list of all unique oils
  const allOils: { name: string; type: string }[] = [];
  OILS_DATA.cold.forEach(o => allOils.push({ name: o, type: "cold" }));
  OILS_DATA.hot.forEach(o => allOils.push({ name: o, type: "hot" }));
  OILS_DATA.sticky.forEach(o => allOils.push({ name: o, type: "sticky" }));
  OILS_DATA.dry.forEach(o => allOils.push({ name: o, type: "dry" }));
  OILS_DATA.nonDry.forEach(o => allOils.push({ name: o, type: "nonDry" }));

  // Remove duplicates
  const uniqueOils = allOils.filter((oil, index, self) =>
    index === self.findIndex(t => t.name === oil.name)
  );

  const handleMixingCheck = () => {
    if (!oilA || !oilB) {
      setMixingResult({
        status: "warn",
        title: "⚠️ الرجاء اختيار الزيتين أولاً",
        body: "قم بتحديد مادة الزيت الأولى والزيت الثانية بالخيارات لتقييم تجانسهما الكيميائي."
      });
      return;
    }

    if (oilA === oilB) {
      setMixingResult({
        status: "warn",
        title: "⚠️ لقد اخترت نفس زيت المادة!",
        body: "لا يوجد تفاعل تداخل دمج غريب عند دحرجة زيت مع نفسه؛ الرجاء اختيار مادتين مختلفتين للتقييم."
      });
      return;
    }

    // Determine categories for both
    const isHotA = OILS_DATA.hot.includes(oilA);
    const isHotB = OILS_DATA.hot.includes(oilB);
    const isStickyA = OILS_DATA.sticky.includes(oilA);
    const isStickyB = OILS_DATA.sticky.includes(oilB);
    const isDryA = OILS_DATA.dry.includes(oilA);
    const isDryB = OILS_DATA.dry.includes(oilB);

    if (isHotA && isHotB) {
      setMixingResult({
        status: "danger",
        title: "🚫 تحذير شديد الخطورة: ممنوع الدمج!",
        body: `كل من [${oilA}] و [${oilB}] هما من عائلة الزيوت الحارة واللاذعة. خلط الزيوت الحارة معاً يثير تهيجاً جلدياً حاداً، ويلهب جذور الخلايا مسبباً تساقط شعر عاجلاً بدلاً من التغذية والنمو. يجب تمديد أي زيت حار بنفط بارد رقيق بنسبة لا تقل عن 70%.`
      });
    } else if (isStickyA && isStickyB) {
      setMixingResult({
        status: "danger",
        title: "🚫 ممنوع: لزوجة خانقة للمسامات الجلدية!",
        body: `إن [${oilA}] و [${oilB}] كلاهما زيوت شديدة اللزوجة والكثافة. الدمج الحصري بينهما يسد مسام الرأس ويمنع تهوية بصلة الشعر، ويؤدي لنشوء قشرة دهنية تالفة وخنق الجذور. يجب تمديد لزوجة هذه المواد بزيت حامل خفيف كالسمسم والحبة السوداء واللوز.`
      });
    } else if (isDryA && isDryB) {
      setMixingResult({
        status: "warn",
        title: "⚠️ تنبيه: خليط تسبب الجفاف المفرط!",
        body: `المادتان [${oilA}] و [${oilB}] تنتميان لعائلة الزيوت التجفيفية (Dry Oils). دمج الزيوت الجافة معاً يسحب رطوبة البشرة لتبخرها بسرعة ويجفف الأدمة. يجب كسر جفاف المنتج بإضافة زيوت مرطبة غنية بأوميغا الدهنية كالجوجوبا والأرغان والأفوكادو.`
      });
    } else if ((isHotA && !isHotB) || (!isHotA && isHotB)) {
      const hotO = isHotA ? oilA : oilB;
      const otherO = isHotA ? oilB : oilA;
      setMixingResult({
        status: "success",
        title: "✅ خليط آمن وموصى به علمياً!",
        body: `المزيج ممتاز ومتوازن ريولوجياً. يقوم الزيت الخفيف [${otherO}] بكسر وتلطيف حدة وسخونة الزيت الحار الفعال [${hotO}]، مما يحمي الفروة من التخريش ويحفز جريان الدورة الدموية بشكل رقيق وصحي لتفتيح خلايا الطور الجلدي.`
      });
    } else {
      setMixingResult({
        status: "success",
        title: "✅ دمج متوازن ومستقر",
        body: `إن المزيج بين [${oilA}] و [${oilB}] هو خليط طبيعي سليم يخلو من أي عارض كيميائي تكميلي، ويصلح للاستخدام اليومي المباشر أو وضعه كطور زيتي معتدل في تحضير مستحلب اللوشن والكريم اليومي.`
      });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 mb-2 flex items-center gap-2">
        🌿 علم وتصنيف الزيوت التجميلية الكيميائية
      </h3>

      {/* Categories Cards Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Cold Oils */}
        <div className="bg-slate-900 text-slate-200 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h4 className="font-black text-sm text-sky-450 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
              ❄️ الزيوت الباردة
            </h4>
            <span className="text-[10px] text-zinc-450 bg-slate-800 px-2 py-0.5 rounded-md font-bold">معتدلة التخريش</span>
          </div>
          <p className="text-[11px] text-zinc-400 font-semibold leading-relaxed">
            لا تسبب حرارة أو إثارة قوية للأوعية، تعتبر زيوت تمديد حاملة رائعة لتخفيف الزيوت الحادة واللزجة.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {OILS_DATA.cold.map((o, idx) => (
              <span key={idx} className="px-2 py-1 bg-slate-850 hover:bg-slate-800 border border-slate-800 rounded-lg text-xs font-semibold text-zinc-300">
                {o}
              </span>
            ))}
          </div>
        </div>

        {/* Hot Oils */}
        <div className="bg-slate-900 text-slate-200 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h4 className="font-black text-sm text-orange-450 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
              🔥 الزيوت الحارة
            </h4>
            <span className="text-[10px] text-zinc-455 bg-orange-950/40 text-orange-400 px-2 py-0.5 rounded-md font-bold">لا تدمج معاً!</span>
          </div>
          <p className="text-[11px] text-zinc-400 font-semibold leading-relaxed">
            تحوي مركبات لاذعة تحفز تمدد الأوعية وتدفق الدم بقوة عظمى للبصيلات، ويمنع خلطها ببعض مطلقاً.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {OILS_DATA.hot.map((o, idx) => (
              <span key={idx} className="px-2 py-1 bg-orange-950/20 hover:bg-orange-900/30 border border-orange-900/20 rounded-lg text-xs font-semibold text-orange-400">
                {o}
              </span>
            ))}
          </div>
        </div>

        {/* Sticky Oils */}
        <div className="bg-slate-900 text-slate-200 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h4 className="font-black text-sm text-amber-500 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              🍯 الزيوت اللزجة
            </h4>
            <span className="text-[10px] text-zinc-455 bg-slate-800 px-2 py-0.5 rounded-md font-bold">تغلق المسام خاماً</span>
          </div>
          <p className="text-[11px] text-zinc-400 font-semibold leading-relaxed">
            تمتاز بوزن جزيئي عالي وقوام كثيف لزج يحبس المياه، تُخلط لحبس رطوبة الجلد وتخفف بزيت خفيف.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {OILS_DATA.sticky.map((o, idx) => (
              <span key={idx} className="px-2 py-1 bg-slate-850 hover:bg-slate-800 border border-slate-800 rounded-lg text-xs font-semibold text-amber-400">
                {o}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Interactive Oil Blending Advisor */}
      <h3 className="text-lg font-black text-slate-900 pt-4 border-r-4 border-amber-500 pr-3.5 mb-2">
        🔀 مستشار ومقيم دمج الزيوت التفاعلي المبرمج
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Advisor Inputs Control */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
          <p className="text-xs text-slate-500 font-semibold leading-relaxed">
            اختر مادتين من قاعدة الزيوت السليمة لنقوم فوراً بتحليل كفاءة خلطهما وذوبان أطوارهما وتوليد تقرير استشاري لخط التحضير:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">زيت المادة الأولى 🧪</label>
              <select 
                value={oilA} 
                onChange={(e) => setOilA(e.target.value)}
                className="w-full text-xs font-black text-slate-800 bg-slate-50 border-2 border-slate-200 hover:border-emerald-500 rounded-xl px-4 py-3 cursor-pointer outline-none transition-colors"
              >
                <option value="">-- اضغط للاختيار --</option>
                {uniqueOils.map((o, idx) => (
                  <option key={idx} value={o.name}>{o.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">زيت المادة الثانية 🧪</label>
              <select 
                value={oilB} 
                onChange={(e) => setOilB(e.target.value)}
                className="w-full text-xs font-black text-slate-800 bg-slate-50 border-2 border-slate-200 hover:border-emerald-500 rounded-xl px-4 py-3 cursor-pointer outline-none transition-colors"
              >
                <option value="">-- اضغط للاختيار --</option>
                {uniqueOils.map((o, idx) => (
                  <option key={idx} value={o.name}>{o.name}</option>
                ))}
              </select>
            </div>

          </div>

          <button
            onClick={handleMixingCheck}
            className="w-full py-3.5 bg-slate-900 border border-slate-800 hover:bg-emerald-800 hover:border-emerald-700 text-white font-black text-xs rounded-xl tracking-tight flex items-center justify-center gap-2 transition-all duration-200 shadow-md cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            فحص وتدقيق دمج الزيتين معملياً
          </button>
        </div>

        {/* Advisor Report Result Card */}
        <div className="bg-slate-950 p-6 rounded-2xl text-slate-200 flex flex-col justify-center border border-slate-800">
          {mixingResult.status === "idle" ? (
            <div className="text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-amber-500">
                <ArrowRightLeft className="w-5 h-5 animate-pulse" />
              </div>
              <h4 className="text-sm font-black text-white">انتظار خيارات المكونات...</h4>
              <p className="text-[11px] text-zinc-400 font-semibold max-w-sm mx-auto leading-relaxed">
                حدد الزيت الأول والثاني في الخيارات المفتوحة، وسنولد لك فوراً تقريراً مفصلاً حول كفاءة الاستحلاب والتجانس والصحة الجلدية.
              </p>
            </div>
          ) : (
            <div className="space-y-4 animate-scale-up">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-900">
                <span className={`
                  p-1.5 rounded-lg flex items-center justify-center
                  ${mixingResult.status === "danger" ? "bg-red-500/20 text-red-500" : ""}
                  ${mixingResult.status === "warn" ? "bg-amber-500/20 text-amber-500" : ""}
                  ${mixingResult.status === "success" ? "bg-emerald-500/20 text-emerald-500" : ""}
                `}>
                  <ShieldAlert className="w-5 h-5" />
                </span>
                <h4 className="text-sm font-black text-white">{mixingResult.title}</h4>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed" style={{ textJustify: "inter-word" }}>
                {mixingResult.body}
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
