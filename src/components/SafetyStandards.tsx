import React from "react";
import { SAFETY_RULES_DATA, STANDARDS_DATA } from "../data";
import { ShieldCheck, ShieldAlert, BadgeInfo, AlertOctagon, HelpCircle } from "lucide-react";

export default function SafetyStandards() {
  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      
      {/* Safety Regulations Section */}
      <div>
        <div className="mb-6">
          <h3 className="text-xl font-black text-slate-900 border-r-4 border-rose-600 pr-3.5 flex items-center gap-2">
            ⚠️ موانع وتحذيرات السلامة الكيميائية الجلدية بالبصرة
          </h3>
          <p className="text-[11px] text-zinc-450 font-bold pr-4 mt-1">توضح هذه التوجيهات الخطيرة الممارسات المحظورة معملياً لحماية المنتجات والجسد</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SAFETY_RULES_DATA.map((rule, idx) => {
            const isDang = rule.level === "danger";
            const isWarn = rule.level === "warn";
            
            return (
              <div 
                key={idx} 
                className={`
                  p-5 rounded-2xl border flex items-start gap-4 shadow-3xs leading-relaxed transition-all hover:scale-[1.01]
                  ${isDang ? "bg-rose-50/50 border-rose-200/50 text-rose-950" : ""}
                  ${isWarn ? "bg-amber-50/50 border-amber-250/30 text-amber-950" : ""}
                  ${rule.level === "info" ? "bg-blue-50/40 border-blue-200/50 text-blue-950" : ""}
                `}
              >
                <span className={`
                  p-2.5 rounded-xl shrink-0 flex items-center justify-center
                  ${isDang ? "bg-rose-100 text-rose-700" : ""}
                  ${isWarn ? "bg-amber-100 text-amber-700" : ""}
                  ${rule.level === "info" ? "bg-blue-100 text-blue-700" : ""}
                `}>
                  {isDang ? <AlertOctagon className="w-6 h-6" /> : isWarn ? <ShieldAlert className="w-6 h-6" /> : <BadgeInfo className="w-6 h-6" />}
                </span>
                
                <div className="space-y-1.5 select-text">
                  <h4 className={`text-[13.5px] font-black ${isDang ? "text-rose-900" : isWarn ? "text-amber-900" : "text-blue-900"}`}>
                    {rule.title}
                  </h4>
                  <p className="text-xs font-semibold leading-relaxed" style={{ textJustify: "inter-word" }}>
                    {rule.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quality Standards Section */}
      <div>
        <div className="mb-6">
          <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 flex items-center gap-2">
            📐 المعايير الهندسية وضمان الجودة الكوزميتيكية (Cosmetics GMP)
          </h3>
          <p className="text-[11px] text-zinc-450 font-bold pr-4 mt-1">المواصفات القياسية الدولية لضمان نقاء المنتجات وخلوها من الميكروب والبلمرة المعيبة</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STANDARDS_DATA.map((std, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs space-y-3 hover:border-emerald-200 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2.5">
                <span className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <h4 className="font-black text-xs text-emerald-850">
                  {std.title}
                </h4>
              </div>
              <p className="text-[11.5px] text-zinc-500 font-semibold leading-relaxed" style={{ textJustify: "inter-word" }}>
                {std.body}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
