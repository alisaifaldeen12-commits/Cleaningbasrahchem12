import React, { useState } from "react";
import { FORMULAS_DATA } from "../data";
import { 
  Sparkle, 
  Activity, 
  HelpCircle,
  FlaskConical,
  ShieldAlert,
  CornerDownLeft,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function HairCare() {
  const [openSection, setOpenSection] = useState<string | null>("hairStructure");
  const [selectedFormula, setSelectedFormula] = useState<string>("shampooNormal");

  const toggleSection = (sec: string) => {
    setOpenSection(openSection === sec ? null : sec);
  };

  const hairFormulas = [
    { id: "shampooNormal", name: "شامبو احترافي للشعر العادي" },
    { id: "shampooAntiDandruff", name: "شامبو طبي علاجي ضد القشرة" },
    { id: "hairSerum", name: "سيروم لمعان وحرارة ألياف الشعر" },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 mb-2 flex items-center gap-2">
        💇 بنية الكيراتين، وتوظيف منشطات السطح بمركبات الشعر
      </h3>

      {/* Accordion 1: Hair Structure */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <button 
          onClick={() => toggleSection("hairStructure")}
          className="w-full px-6 py-4 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white flex justify-between items-center text-right font-black text-sm cursor-pointer"
        >
          <span className="flex items-center gap-2.5">
            <Activity className="w-5 h-5 text-emerald-400" />
            انقسام قشور الشعرة وبنية الكيراتين الركيزة
          </span>
          {openSection === "hairStructure" ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        
        {openSection === "hairStructure" && (
          <div className="p-6 space-y-4 text-sm leading-relaxed border-t border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-4 bg-emerald-50/40 rounded-xl border border-emerald-100/50">
                <h4 className="font-black text-emerald-850 mb-2">🛡️ طبقة البشرة السطحية (Cuticle)</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  درع واق يتكون من حراشف متراكبة من الكيراتين الميت لحجز الرطوبة بالداخل. تلفها بفعل قلويات الحرارة الشديدة أو الصبغات غير المتوازنة يؤدي لتفككها وتقصف ولمعان الشعر الباهت.
                </p>
              </div>

              <div className="p-4 bg-amber-50/45 rounded-xl border border-amber-100/50">
                <h4 className="font-black text-slate-900 mb-2">🧬 طبقة القشرة الوسطى (Cortex)</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  المخزن الكيميائي المرن للشعرة. تحوي حبالاً ليفية متينة من الكيراتين والروابط الكبريتية المسؤولة عن شكل تسريح التجعيد أو التسبيل الدائم، وبها يختبئ صبغ الميلانين المحدد للون الشيب.
                </p>
              </div>

              <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200/50">
                <h4 className="font-black text-slate-800 mb-2">🪵 النخاع الداخلي (Medulla)</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  اللب المركزي العميق لسمك الشعرة، تفتقر له خيوط الشعر الرفيعة والأشقر الطبيعي لعدم متطلباته وتظهر بوضوح في الشعر الخشن والسميك.
                </p>
              </div>

            </div>

            <div className="p-4 bg-slate-900 text-slate-200 rounded-xl text-xs font-semibold leading-relaxed">
              <strong className="text-amber-400 font-black">التحليل الوزني والذري لصحة الشعرة:</strong><br />
              <p className="mt-1">
                تتألف الشعرة كيميائياً من البروتين المعقد بنسبة <span className="text-emerald-400 font-black">85% كيراتين</span>، رطوبة نسبية بنسبة <span className="text-emerald-400 font-black">7% ماء</span>، شحوم ودهون <span className="text-emerald-400 font-black">3%</span>، وأصباغ الميلانين <span className="text-emerald-400 font-black">2%</span>، بجانب تراكيز ذرية من الفلزات والرماد العضوي مثل الألمنيوم والكروم والكالسيوم والحديد والنحاس والمغنيسيوم والزنك.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Accordion 2: Surfactants science */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <button 
          onClick={() => toggleSection("surfactants")}
          className="w-full px-6 py-4 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white flex justify-between items-center text-right font-black text-sm cursor-pointer"
        >
          <span className="flex items-center gap-2.5">
            <Sparkle className="w-5 h-5 text-amber-400" />
            علم تصنيف منشطات السطح الرغوية (Surfactants) بالشعب الكيميائي
          </span>
          {openSection === "surfactants" ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {openSection === "surfactants" && (
          <div className="p-6 text-sm leading-relaxed border-t border-slate-100 space-y-4">
            <p className="text-xs text-slate-600 font-bold">
              توزع العوامل المنشطة للسطح خافضة التوتر السطحي للمياه والشحوم لربطهما وتنظيف الفروة ضمن 4 عائلات رئيسية من حيث الشحنة الكهروستاتيكية:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              <div className="p-4 bg-red-50/50 border border-red-100 rounded-xl">
                <h4 className="font-black text-red-900 text-xs mb-1">⚡ الأنيونية (Anionic - سالبة الشحنة)</h4>
                <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                  تنظيف جبار ورغوة هائلة مثل التكسابون (SLS/SLES) وحامض السلفونيك. غير مناسبة للشعر التالف بمفردها لتجفيفها الشديد.
                </p>
              </div>

              <div className="p-4 bg-teal-50/50 border border-teal-100 rounded-xl">
                <h4 className="font-black text-teal-905 text-xs mb-1">⚡ الكاتيونية (Cationic - موجبة الشحنة)</h4>
                <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                  تعتبر بلسم للشعر مثل الديكوارت. تمسك شحنات الشعرة التالفة السالبة لتغلفها وتعيد لها اللمعان والنعومة وحرير الأطياف.
                </p>
              </div>

              <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-xl">
                <h4 className="font-black text-amber-900 text-xs mb-1">⚡ الأمفوتيرية (Amphoteric - مزدوجة)</h4>
                <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                  تتكيف مع شحنتين لتمنح لطفاً ونعومة فائقة للرغوة مثل الكوكو بيتاين (بيتائين)، وهي مهدئ للتخريش ومثالية لشامبو الأطفال.
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <h4 className="font-black text-slate-800 text-xs mb-1">⚡ غير الأيونية (Nonionic - متعادلة)</h4>
                <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                  خالية من الشحنات مثل التوين والكمبرلان (KD/Comperlan). تحسن ذوبان العطور، تثبت الرغاوي وتغلظ القوام دون تبخر الماء.
                </p>
              </div>

            </div>
          </div>
        )}
      </div>

      {/* Hair Formulations Grid */}
      <h3 className="text-lg font-black text-slate-900 pt-4 border-r-4 border-amber-500 pr-3.5 mb-2">
        ⚗️ موسوعة الهيئة لصياغة وتجهيز مستحضرات الشعر
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left selector */}
        <div className="bg-slate-900 text-slate-200 p-4 rounded-2xl flex flex-col gap-2 shadow-md">
          <p className="text-xs text-teal-400 font-black mb-2 border-b border-slate-800 pb-2">📋 حدد المزيج الكيميائي للشعر:</p>
          {hairFormulas.map((f) => {
            const isSel = selectedFormula === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setSelectedFormula(f.id)}
                className={`
                  w-full text-right py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer
                  ${isSel 
                    ? "bg-teal-700 text-white shadow-lg shadow-teal-950/55 border-r-4 border-amber-400" 
                    : "hover:bg-slate-800 text-zinc-300"
                  }
                `}
              >
                {f.name}
              </button>
            );
          })}
        </div>

        {/* Right card */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              <span className="p-1.5 bg-teal-50 text-teal-700 rounded-lg">
                <FlaskConical className="w-5 h-5" />
              </span>
              <h4 className="text-base font-black text-teal-850">
                {FORMULAS_DATA[selectedFormula]?.title}
              </h4>
            </div>

            {/* Recipe Table */}
            <div className="border border-slate-100 rounded-xl overflow-hidden mb-4">
              <div className="grid grid-cols-12 bg-slate-950 text-white text-xs font-black p-3 text-right">
                <div className="col-span-8">اسم المكون تجميلياً كيميائياً</div>
                <div className="col-span-4 text-left">الوزن التجاري بالصيغة</div>
              </div>
              <div className="divide-y divide-slate-100">
                {FORMULAS_DATA[selectedFormula]?.items.map((i, idx) => (
                  <div key={idx} className="grid grid-cols-12 text-slate-600 text-xs font-semibold p-3 text-right hover:bg-slate-50/70 transition-colors">
                    <div className="col-span-8 flex items-center gap-1.5">
                      <CornerDownLeft className="w-3.5 h-3.5 text-teal-600" />
                      {i.name}
                    </div>
                    <div className="col-span-4 text-left font-mono font-bold text-teal-700">{i.amount}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instruction block */}
            {FORMULAS_DATA[selectedFormula]?.instructions && (
              <div className="p-4 bg-teal-50/30 border border-teal-100 rounded-xl text-xs leading-relaxed font-semibold text-slate-700 space-y-1">
                <strong className="text-teal-900 font-bold">⚙️ الإجراء الفني لحل وتجانس الشحنات الرغوية:</strong>
                <p>{FORMULAS_DATA[selectedFormula]?.instructions}</p>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
