import React, { useState } from "react";
import { FORMULAS_DATA } from "../data";
import { 
  GlassWater, 
  FlaskConical, 
  CornerDownLeft, 
  Sparkles,
  Heart
} from "lucide-react";

export default function Makeup() {
  const [selectedMakeup, setSelectedMakeup] = useState<string>("lipstick");

  const makeupFormulas = [
    { id: "lipstick", name: "أحمر شفاه ثبات مرطب طبيعي" },
    { id: "blusher", name: "بودرة الخدود المكبوسة كوزمتك" },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 mb-2 flex items-center gap-2">
        💄 كيمياء صياغة مستحضرات المكياج والألوان
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left selector */}
        <div className="bg-slate-900 text-slate-200 p-4 rounded-2xl flex flex-col gap-2 shadow-md">
          <p className="text-xs text-rose-455 font-black mb-2 border-b border-slate-800 pb-2">📋 حدد مستحضر التلوين التجميلي:</p>
          {makeupFormulas.map((f) => {
            const isSel = selectedMakeup === f.id;
            return (
              <button
                key={f.id}
                onClick={(() => setSelectedMakeup(f.id))}
                className={`
                  w-full text-right py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer
                  ${isSel 
                    ? "bg-rose-600 text-white shadow-lg shadow-rose-950/55 border-r-4 border-amber-400" 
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
              <span className="p-1.5 bg-rose-50 text-rose-650 rounded-lg">
                <GlassWater className="w-5 h-5" />
              </span>
              <h4 className="text-base font-black text-rose-850">
                {FORMULAS_DATA[selectedMakeup]?.title}
              </h4>
            </div>

            {/* Recipe Table */}
            <div className="border border-slate-100 rounded-xl overflow-hidden mb-4">
              <div className="grid grid-cols-12 bg-slate-950 text-white text-xs font-black p-3 text-right">
                <div className="col-span-8">اسم المادة ودورها الصياغي</div>
                <div className="col-span-4 text-left">الوزن القياسي بالتركيبة</div>
              </div>
              <div className="divide-y divide-slate-100">
                {FORMULAS_DATA[selectedMakeup]?.items.map((i, idx) => (
                  <div key={idx} className="grid grid-cols-12 text-slate-600 text-xs font-semibold p-3 text-right hover:bg-slate-50/70 transition-colors">
                    <div className="col-span-8 flex items-center gap-1.5">
                      <CornerDownLeft className="w-3.5 h-3.5 text-rose-500" />
                      {i.name}
                    </div>
                    <div className="col-span-4 text-left font-mono font-bold text-rose-700">{i.amount}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instruction if exists */}
            {FORMULAS_DATA[selectedMakeup]?.instructions && (
              <div className="p-4 bg-rose-50/30 border border-rose-100 rounded-xl text-xs leading-relaxed font-semibold text-slate-700 space-y-1">
                <strong className="text-rose-900 font-bold">⚙️ ملاحظة الصبّ والموازنة الريولوجية:</strong>
                <p>{FORMULAS_DATA[selectedMakeup]?.instructions}</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Specialty Formulation: Eye & Makeup Remover (Dual Phase) */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
        <h4 className="text-base font-black text-slate-900 border-r-4 border-rose-500 pr-3.5 flex items-center gap-1.5">
          <Sparkles className="w-5 h-5 text-rose-500" />
          الصيغة الاحترافية لمزيل مكياج العيون ومنظف البشرة الثنائي الطور (Dual-Phase)
        </h4>

        <p className="text-xs text-slate-500 font-semibold leading-relaxed">
          يتألف مزيل المكياج المحترف من طورين منفصلين تماماً يختلطان بالرج المؤقت لجمع قدرة الزيوت السيليكونية الخفيفة المذيبة للمكياج المقاوم للماء، والطور المائي المغذي الملطف لمجرى العين.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="p-4 bg-blue-50/20 border border-blue-100 rounded-xl space-y-2">
            <h5 className="font-bold text-blue-900 text-xs flex items-center gap-1">
              💦 الطور المائي المرطب (المائي)
            </h5>
            <div className="text-[11px] text-zinc-600 font-semibold pl-4 divide-y divide-blue-50">
              <div className="py-1 flex justify-between"><span>ماء مقطر فائق التعقيم</span><span>350 غ</span></div>
              <div className="py-1 flex justify-between"><span>ماء الورد الطبيعي المنعش</span><span>40 غ</span></div>
              <div className="py-1 flex justify-between"><span>غليسرين (مرطب ومثبت)</span><span>2 غ</span></div>
              <div className="py-1 flex justify-between"><span>بانتينول فيتامين B5 (الترميم)</span><span>2 غ</span></div>
              <div className="py-1 flex justify-between"><span>جل الصبار الأصلي المخفف</span><span>10 غ</span></div>
              <div className="py-1 flex justify-between"><span>صوديوم لاكتات (منعم ملمس الأدمة)</span><span>1 غ</span></div>
              <div className="py-1 flex justify-between"><span>كوكو بيتائين bb4 اللطيف جداً</span><span>4 غ</span></div>
            </div>
          </div>

          <div className="p-4 bg-orange-50/20 border border-orange-100 rounded-xl space-y-2">
            <h5 className="font-bold text-orange-900 text-xs flex items-center gap-1">
              🌿 الطور الزيتي العازل ومذيب الأصباغ
            </h5>
            <div className="text-[11px] text-zinc-600 font-semibold pl-4 divide-y divide-orange-50">
              <div className="py-1 flex justify-between"><span>كريموفور CO40 (Lanette)</span><span>1 غ</span></div>
              <div className="py-1 flex justify-between"><span>توين 20 الموزع التجميلي</span><span>2 غ</span></div>
              <div className="py-1 flex justify-between"><span>زيت اللافندر العطري المنعم</span><span>0.3 غ</span></div>
              <div className="py-1 flex justify-between"><span>زيت النعناع الطبيعي المقبض</span><span>0.2 غ</span></div>
              <div className="py-1 flex justify-between"><span>ديميثيكون أو سيكلوبنتاسيلوكسان</span><span>(الطور الطافي)</span></div>
            </div>
            <p className="text-[10px] text-slate-500 font-bold leading-relaxed pt-2 border-t border-orange-100/50">
              <strong>⚙️ طريقة الخلط:</strong> نضيف كل طور على حدة، ثم نمزج الطور الثاني بدقة مع الأول، وفي النهاية نضيف مادة حافظة <span className="text-rose-600">1 غ فينونيب</span>.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
