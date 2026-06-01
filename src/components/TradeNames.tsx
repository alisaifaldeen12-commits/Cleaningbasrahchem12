import React, { useState } from "react";
import { CHEMICAL_NAMES_DATA } from "../data";
import { Search, Tag, Eye } from "lucide-react";

export default function TradeNames() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = CHEMICAL_NAMES_DATA.filter(
    n =>
      n.trade.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.chemical.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 flex items-center gap-2">
            🏷️ الترجمة الهندسية للأسماء التجارية الكيميائية الشائعة
          </h3>
          <p className="text-[11px] text-zinc-450 font-bold pr-4 mt-1">توضح هذه الفهرسة الربط بين الاسم المداول تجارياً بأسواق البصرة وبين الاسم العلمي الهندسي الأكاديمي للمواد</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="🔍 ابحث باسم تجاري أو علمي..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-4 pr-11 py-3 bg-white border-2 border-slate-200 focus:border-emerald-500 text-xs font-semibold text-slate-800 rounded-xl outline-none transition-colors w-72 shadow-2xs"
          />
        </div>
      </div>

      {/* Grid of Dictionary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item, idx) => (
          <div 
            key={idx} 
            className="group relative bg-white border border-slate-100 p-5 rounded-2xl hover:border-emerald-200 hover:shadow-lg transition-all duration-300 flex items-start gap-4 hover:-translate-y-1 overflow-hidden"
          >
            {/* Visual indicator corner */}
            <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-emerald-50/60 to-transparent group-hover:from-emerald-100/80 rounded-bl-2xl transition-colors"></div>
            
            {/* Huge icon */}
            <div className="w-12 h-12 bg-slate-50 text-2xl flex items-center justify-center rounded-xl border border-zinc-100 shrink-0 group-hover:scale-110 transition-transform">
              {item.icon || "🧪"}
            </div>

            <div className="space-y-1 pt-1.5 flex-1 select-text">
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">الاسم الشائع تجارياً</span>
              <h4 className="text-base font-black text-emerald-850 group-hover:text-emerald-900 transition-colors">
                {item.trade}
              </h4>
              <div className="pt-2 border-t border-slate-50 mt-1.5 flex flex-col">
                <span className="text-[9px] text-zinc-400 font-bold tracking-wider">الاسم العلمي الهندسي (IUPAC)</span>
                <span className="text-xs font-extrabold text-slate-700 leading-relaxed font-sans">{item.chemical}</span>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full bg-white border border-slate-100 p-8 rounded-2xl text-center text-slate-400 font-bold">
            ⚠️ لم يعثر القاموس الفني على أي مطابقة للعنوان المدرج.
          </div>
        )}
      </div>

    </div>
  );
}
