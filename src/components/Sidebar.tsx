import React from "react";
import LogoImage from "../assets/images/basra_chem_logo_1780319258986.png";
import { useAuth } from "./SubscriptionGuard";
import { 
  Home as HomeIcon, 
  Sparkles, 
  Sparkle,
  GlassWater, 
  Flame, 
  Calculator, 
  Beaker, 
  Percent, 
  Tag, 
  ShieldCheck, 
  HelpCircle, 
  Bot, 
  LogOut,
  X,
  Menu
} from "lucide-react";

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  orgName: string;
  devName: string;
}

export default function Sidebar({ 
  currentPage, 
  onPageChange, 
  isOpen, 
  onToggle,
  orgName,
  devName
}: SidebarProps) {
  const { userEmail, isAdmin, logout } = useAuth();
  
  const navItems = [
    { id: "home", label: "الرئيسية", icon: <HomeIcon className="w-5 h-5" /> },
    { id: "skin", label: "العناية بالبشرة", icon: <Sparkles className="w-5 h-5" /> },
    { id: "hair", label: "العناية بالشعر", icon: <Sparkle className="w-5 h-5" /> },
    { id: "makeup", label: "مستحضرات التجميل", icon: <GlassWater className="w-5 h-5" /> },
    { id: "oils", label: "علم الزيوت الكيميائي", icon: <Flame className="w-5 h-5" /> },
    { id: "calculator", label: "حاسبة HLB الفنيّة", icon: <Calculator className="w-5 h-5" /> },
    { id: "simulator", label: "محاكاة خلط الأطوار", icon: <Beaker className="w-5 h-5" /> },
    { id: "ratios", label: "نسب المواد المسموحة", icon: <Percent className="w-5 h-5" /> },
    { id: "names", label: "الأسماء التجارية الكيميائية", icon: <Tag className="w-5 h-5" /> },
    { id: "safety", label: "السلامة والمعايير الدولية", icon: <ShieldCheck className="w-5 h-5" /> },
    { id: "quiz", label: "اختبار كيمياء التجميل", icon: <HelpCircle className="w-5 h-5" /> },
    { id: "bot", label: "برمجية المعلم الكيميائي", icon: <Bot className="w-5 h-5" /> },
  ];

  if (isAdmin) {
    navItems.push({
      id: "admin_dashboard",
      label: "لوحة تحكم المشرف 🛡️",
      icon: <ShieldCheck className="w-5 h-5 text-amber-400" />
    });
  }

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={onToggle}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-emerald-850 text-white rounded-xl shadow-lg border border-emerald-700 hover:bg-emerald-800 transition-all duration-200"
        aria-label="Toggle Navigation Menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 right-0 z-40 w-72 h-screen
        bg-radial from-slate-900 via-slate-950 to-black
        border-l border-emerald-900/40 text-gray-200
        flex flex-col select-none transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
      `}>
        
        {/* Brand/Logo Section */}
        <div className="p-5 flex flex-col items-center border-b border-emerald-950/60 bg-slate-900/20">
          <div className="relative mb-3 group">
            <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-md group-hover:bg-emerald-500/35 transition-all duration-300"></div>
            <img 
              src={LogoImage} 
              alt="Logo" 
              className="relative w-24 h-24 rounded-full object-cover border-2 border-emerald-500/40 shadow-xl group-hover:scale-105 transition-all duration-300"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-center w-full">
            <h1 className="text-[15px] font-black tracking-tight text-white line-clamp-2">
              {orgName}
            </h1>
            <p className="text-[11px] font-bold text-amber-500 mt-1">
              منصة علوم الكيمياء والتجميل
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1 scrollbar-thin scrollbar-thumb-emerald-950 scrollbar-track-transparent">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onPageChange(item.id);
                  if (window.innerWidth < 1024) {
                    onToggle();
                  }
                }}
                className={`
                  w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-right text-sm font-semibold
                  transition-all duration-250 cursor-pointer group
                  ${isActive 
                    ? "bg-gradient-to-l from-emerald-800 to-teal-850 text-white shadow-md shadow-emerald-950/40 border-r-4 border-amber-500 font-bold" 
                    : "text-slate-300 hover:bg-slate-900/60 hover:text-white border-r-4 border-transparent hover:border-emerald-600/60"
                  }
                `}
              >
                <span className={`transition-transform duration-300 ${isActive ? "text-amber-400" : "text-emerald-500 group-hover:scale-110"}`}>
                  {item.icon}
                </span>
                <span className="flex-1 leading-tight">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Profile / Credits Footer */}
        <div className="p-4 border-t border-emerald-950/60 bg-slate-950/50 text-center space-y-2">
          
          {/* User Email & Logout */}
          <div className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-right space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-zinc-500 font-bold">الحساب النشط:</span>
              <span className="text-emerald-400 font-mono font-bold truncate max-w-[130px]">{userEmail}</span>
            </div>
            <button
              onClick={() => logout()}
              className="w-full py-1 bg-rose-600/10 hover:bg-rose-600 text-rose-400 hover:text-white rounded-lg text-[9px] font-black transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
              <span>تسجيل الخروج</span>
            </button>
          </div>

          <div className="p-2.5 bg-emerald-950/40 border border-emerald-800/10 rounded-xl space-y-1">
            <p className="text-[10px] text-zinc-400 font-bold tracking-wider">برمجة وتطوير المهندس</p>
            <p className="text-[11.5px] font-black text-amber-400 tracking-tight" dir="ltr">
              {devName}
            </p>
          </div>
          <p className="text-[9.5px] text-zinc-400 font-extrabold leading-relaxed">
            🛡️ جميع حقوق النشر والخصوصية محفوظة © 2026
          </p>
          <p className="text-[8px] text-zinc-500 font-bold">
            الهيئة العامة للمهندسين الكيميائيين بالبصرة
          </p>
        </div>
      </aside>

      {/* Backdrop for Mobile */}
      {isOpen && (
        <div 
          onClick={onToggle}
          className="lg:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-xs"
        />
      )}
    </>
  );
}
