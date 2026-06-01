import React, { useState } from "react";
import { Beaker, ShieldAlert, Sparkles, AlertCircle, PlayCircle } from "lucide-react";

export default function MixingBeaker() {
  const [water, setWater] = useState(60);
  const [oil, setOil] = useState(15);
  const [emul, setEmul] = useState(8);
  const [glyc, setGlyc] = useState(5);
  const [pres, setPres] = useState(1);
  const [add, setAdd] = useState(3);

  const [simRun, setSimRun] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [isStable, setIsStable] = useState(true);

  const total = water + oil + emul + glyc + pres + add;

  const runSimulation = () => {
    setSimRun(true);
    const newWarn: string[] = [];

    if (emul < 3 && oil > 10) {
      newWarn.push("⚠️ نسبة المستحلب منخفضة جداً مقارنة بالأطوار الزيتية؛ خطر فصل المنتج التام وخروج الزيوت للأعلى.");
    }
    if (oil > 40) {
      newWarn.push("⚠️ الطور الشحمي يزيد عن 40% من الحجم الكلي؛ يتطلب هذا مستحلبات ثانوية قوية (W/O) ومعادلات خفق ثقيلة لعدم الانفصال.");
    }
    if (pres < 0.5) {
      newWarn.push("🚨 نسبة المادة الحافظة تقل عن 0.5%؛ خطر عالي جداً لنمو العفن والتخمر لملامسة المياه الأكسجين الهوائي.");
    } else if (pres > 2) {
      newWarn.push("🚨 مادة حافظة مركزة مفرطة التواجد (فوق 2%) تتسبب بحساسية وتهيج شديد لقرنية وأدمة الجلد.");
    }
    if (total < 95 || total > 105) {
      newWarn.push(`⚠️ مجموع نسب العينات = ${total}%؛ في دساتير تجهيزات التجميل القياسية، يجب دوماً ضبط المجموع بمعدل 100% بدقة باستخدام الماء المقطر المكمّل.`);
    }

    setWarnings(newWarn);
    const emulToOilRatio = emul / (oil || 1);
    setIsStable(emul >= 4 && oil <= 35 && pres >= 0.5 && pres <= 1.5 && total >= 97 && total <= 103);
  };

  const getLiquidHeight = (val: number) => {
    return `${(val / (total || 1)) * 100}%`;
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 mb-2 flex items-center gap-2">
        🔬 محاكاة معملية تفاعلية لخلط الأطوار المستحلبات
      </h3>

      <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-250/50 text-slate-800 text-xs font-semibold leading-relaxed">
        <strong className="text-emerald-850 font-black">ℹ️ كيف تعمل المحاكاة معملياً؟</strong><br />
        اضبط نسب المكونات بالشرائط الجانبية، حيث يحتسب المهندس الكيميائي مسبقاً مستويات ثبات الزيت والمستحلب والمطهر. انقر على تشغيل المحاكاة لجمع العينات ورؤية ثبات المستحضر في كأس الاختبار.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Sliders Input Control */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
          <h4 className="font-black text-sm text-slate-900 border-b border-zinc-100 pb-2">🧪 اضبط نسب العينات الكيميائية:</h4>

          <div className="space-y-3.5 pl-2">
            
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>ماء مقطر معقم (طور مائي أساسي)</span>
                <span className="text-blue-600 font-mono font-bold">{water}%</span>
              </div>
              <input 
                type="range" min="0" max="100" value={water} 
                onChange={(e) => { setWater(Number(e.target.value)); setSimRun(false); }}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>أطوار الزيوت الدهنية (جوجوبا/ألوز)</span>
                <span className="text-amber-600 font-mono font-bold">{oil}%</span>
              </div>
              <input 
                type="range" min="0" max="60" value={oil} 
                onChange={(e) => { setOil(Number(e.target.value)); setSimRun(false); }}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>عامل الاستحلاب (Tween/GMS/Lanette)</span>
                <span className="text-emerald-600 font-mono font-bold">{emul}%</span>
              </div>
              <input 
                type="range" min="0" max="30" value={emul} 
                onChange={(e) => { setEmul(Number(e.target.value)); setSimRun(false); }}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>غليسرين مرطب مبرد للألانتوين</span>
                <span className="text-purple-600 font-mono font-bold">{glyc}%</span>
              </div>
              <input 
                type="range" min="0" max="25" value={glyc} 
                onChange={(e) => { setGlyc(Number(e.target.value)); setSimRun(false); }}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>المادة الحافظة التجميلية (فينوكسي/فينونيب)</span>
                <span className="text-red-500 font-mono font-bold">{pres}%</span>
              </div>
              <input 
                type="range" min="0" max="5" value={pres} step="0.1"
                onChange={(e) => { setPres(Number(e.target.value)); setSimRun(false); }}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>إضافات فعالة (فيتامينات/بودرة لؤلؤ)</span>
                <span className="text-teal-600 font-mono font-bold">{add}%</span>
              </div>
              <input 
                type="range" min="0" max="20" value={add} 
                onChange={(e) => { setAdd(Number(e.target.value)); setSimRun(false); }}
                className="w-full accent-teal-500 cursor-pointer"
              />
            </div>

          </div>

          <div className="pt-2">
            <button
              onClick={runSimulation}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl tracking-tight flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <PlayCircle className="w-5 h-5 animate-pulse" />
              تشغيل محاكاة مزج وقراءة الثبات الكيميائي
            </button>
          </div>
        </div>

        {/* Right Laboratory Beaker & Diagnose */}
        <div className="bg-slate-950 p-6 rounded-2xl text-slate-200 border border-slate-800 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-black text-zinc-440 tracking-wider mb-5">الكأس المخبري والتحليل الفيزيائي للأطوار:</h4>
            
            {/* Visual Beaker container */}
            <div className="relative w-48 h-64 border-4 border-t-0 border-slate-700 rounded-b-3xl mx-auto overflow-hidden bg-slate-900/40 shadow-inner flex flex-col-reverse justify-start">
              
              {/* Measurement marks */}
              <div className="absolute inset-y-0 right-2 w-3 flex flex-col justify-between text-[8px] text-zinc-650 font-mono py-4 select-none z-20">
                <span>100ml</span><span>80ml</span><span>60ml</span><span>40ml</span><span>20ml</span>
              </div>

              {simRun ? (
                isStable ? (
                  /* Emulsified stable uniform lotion layer */
                  <div 
                    className="w-full bg-gradient-to-t from-zinc-100 via-indigo-50 to-amber-50/50 flex items-center justify-center text-[10px] text-emerald-800 font-black relative overflow-hidden transition-all duration-700"
                    style={{ height: "90%" }}
                  >
                    <div className="absolute inset-0 bg-emerald-500/10 animate-pulse"></div>
                    <span className="relative z-10 text-center leading-tight">✅ مستحلب متجانس مستقر (كريم)</span>
                  </div>
                ) : (
                  /* Decoupled separated layers */
                  <>
                    <div 
                      className="w-full bg-amber-500/80 flex items-center justify-center text-[9px] text-slate-900 font-black tracking-tight transition-all duration-700 animate-pulse border-b border-white/20"
                      style={{ height: getLiquidHeight(oil) }}
                    >
                      ⚠️ طبقة شحوم عارضة {oil}%
                    </div>
                    <div 
                      className="w-full bg-emerald-600/40 flex items-center justify-center text-[9px] text-white font-bold transition-all duration-700"
                      style={{ height: getLiquidHeight(emul) }}
                    >
                      عامل الربط {emul}%
                    </div>
                    <div 
                      className="w-full bg-blue-600/80 flex items-center justify-center text-[9px] text-white font-bold transition-all duration-700"
                      style={{ height: getLiquidHeight(water) }}
                    >
                      الطور المائي {water}%
                    </div>
                    <div 
                      className="w-full bg-purple-600/60 flex items-center justify-center text-[9px] text-white font-bold transition-all duration-700"
                      style={{ height: getLiquidHeight(glyc) }}
                    >
                      غليسرين {glyc}%
                    </div>
                  </>
                )
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-[10px] text-zinc-500 font-black text-center p-4 leading-relaxed">
                  قم بضبط النسب واضغط على زر تشغيل المحاكاة لمشاهدة دمج الأجزاء.
                </div>
              )}
            </div>

            {/* Live Formula Total */}
            <div className="text-center mt-4">
              <span className="text-xs font-bold text-zinc-400">مجموع العقد بالأطوار: </span>
              <strong className={`font-mono text-sm font-black ${total === 100 ? "text-emerald-400" : "text-amber-500"}`}>
                {total}%
              </strong>
            </div>
          </div>

          {/* Expert Diagnostics report */}
          {simRun && (
            <div className="mt-5 space-y-3.5 border-t border-slate-900 pt-4">
              <h5 className="text-[11px] font-black text-white tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                تقرير الموازنة والاستقرار التجميلي:
              </h5>

              {isStable ? (
                <div className="p-3 bg-emerald-950/40 border border-emerald-800/15 rounded-xl text-emerald-400 text-xs font-semibold leading-relaxed">
                  <strong>✅ توافق تجانس ممتاز:</strong><br />
                  قوة المستحلب مناسبة لتخفيف شحوم الزيت ومستوى المواد الحافظة آمن ويمنع نشاط الميكروبات. تغلغل المغذيات معتدل ومناسب للصنع المعملي التجميلي الصالح للاستخدام الفوري.
                </div>
              ) : (
                <div className="p-3 bg-amber-950/50 border border-amber-850/15 rounded-xl text-amber-500 text-xs font-semibold leading-relaxed">
                  <strong>⚠️ تنبيه: المستبين غير مستقر:</strong><br />
                  لوحظ تداخلات تؤدي لهبوط لزوجة الكريم أو غزو بكتيري. قم بالاطلاع على تحذيرات الأخطاء الواردة أدناه لتعديل قيم الصيغة والتجريب مجدداً.
                </div>
              )}

              {warnings.length > 0 && (
                <div className="space-y-1.5">
                  {warnings.map((w, idx) => (
                    <div key={idx} className="p-2.5 bg-rose-950/30 border border-rose-900/10 rounded-lg text-[10.5px] leading-relaxed text-rose-300 font-bold flex items-start gap-1.5 select-text">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      <span>{w}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
