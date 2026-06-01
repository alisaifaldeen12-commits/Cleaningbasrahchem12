import React, { useState } from "react";
import { RATIOS_DATA } from "../data";
import { Search, Percent, Info, AlertTriangle } from "lucide-react";

export default function RatiosTable() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = RATIOS_DATA.filter(
    item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.chemical.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.notes.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 flex items-center gap-2">
            📊 نسب وتحذيرات إضافة المواد التجميلية الكوزمتكية
          </h3>
          <p className="text-[11px] text-zinc-450 font-bold pr-4 mt-1">توضح هذه اللائحة الهندسية المعتمدة المستويات الآمنة للمضافات والجرعات منعاً لتخرش الجلد</p>
        </div>

        {/* Input search */}
        <div className="relative">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="🔍 ابحث عن مادة تجميلية..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-4 pr-11 py-3 bg-white border-2 border-slate-200 focus:border-emerald-500 text-xs font-semibold text-slate-800 rounded-xl outline-none transition-colors w-72 shadow-2xs"
          />
        </div>
      </div>

      {/* Main Ratios Directory Table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs font-semibold collapse-table">
            <thead>
              <tr className="bg-slate-900 text-white text-[11px] font-black tracking-wider">
                <th className="p-4">اسم المادة تجميلياً وعلمياً</th>
                <th className="p-4">الاسم الكيميائي الدولي (INCI)</th>
                <th className="p-4 text-center">النسبة المئوية الآمنة بالصيغة</th>
                <th className="p-4">دواعي الموازنة ومحاذير الاستعمال الكيميائي</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-4">
                    <span className="font-black text-slate-900 block text-sm">{r.name}</span>
                  </td>
                  <td className="p-4 font-mono font-bold text-slate-500" dir="ltr">{r.chemical}</td>
                  <td className="p-4 text-center font-bold">
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl font-mono text-[11.5px] font-extrabold shadow-3xs">
                      <Percent className="w-3.5 h-3.5 opacity-60 shrink-0" />
                      {r.ratio}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 font-medium text-[11.5px] leading-relaxed max-w-sm" style={{ textJustify: "inter-word" }}>
                    {r.notes || <span className="text-zinc-400 italic font-bold">مضافة معتدلة الأطوار</span>}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-400 font-bold text-sm">
                    ⚠️ لم نجد مادة تجميل كيميائية تطابق عنوان البحث المكتوب.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
