import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import SkinCare from "./components/SkinCare";
import HairCare from "./components/HairCare";
import Makeup from "./components/Makeup";
import Oils from "./components/Oils";
import HLBResultMeter from "./components/HLBResultMeter";
import MixingBeaker from "./components/MixingBeaker";
import RatiosTable from "./components/RatiosTable";
import TradeNames from "./components/TradeNames";
import SafetyStandards from "./components/SafetyStandards";
import ChemistryQuiz from "./components/ChemistryQuiz";
import KozmetikBot from "./components/KozmetikBot";
import PWAInstaller from "./components/PWAInstaller";
import AdminDashboard from "./components/AdminDashboard";
import SubscriptionGuard, { useAuth } from "./components/SubscriptionGuard";
import { APP_INFO } from "./data";
import { Menu } from "lucide-react";

export default function App() {
  return (
    <SubscriptionGuard>
      <AppContent />
    </SubscriptionGuard>
  );
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { logActivity } = useAuth();

  const orgName = APP_INFO.organization;
  const devName = APP_INFO.developer;

  // Log navigation actions on change
  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    
    // Arabic friendly translation for automated logging
    const pageTitles: Record<string, string> = {
      home: "الواجهة الرئيسية والمؤشرات",
      skin: "العناية بالبشرة والأنسجة",
      hair: "العناية بالشعر والكيراتين",
      makeup: "صياغة مستحضرات المكياج",
      oils: "علم الزيوت الكيميائي",
      calculator: "حاسبة HLB الفنيّة",
      simulator: "محاكاة خلط الأطوار الحيوية",
      ratios: "لائحة نسب المواد الآمنة",
      names: "قاموس الأسماء التجارية",
      safety: "مخاطر السلامة والمعايير المصنعية",
      quiz: "مباراة تقييم كيمياء التجميل",
      bot: "برمجية المعلم الكيميائي",
      admin_dashboard: "لوحة تحكم المشرف والنشاط"
    };

    const friendlyTitle = pageTitles[page] || page;
    logActivity("تصفح الصفحة", `قام بفتح وتصفح تطبيق: [${friendlyTitle}]`);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onPageChange={handlePageChange} orgName={orgName} devName={devName} />;
      case "skin":
        return <SkinCare />;
      case "hair":
        return <HairCare />;
      case "makeup":
        return <Makeup />;
      case "oils":
        return <Oils />;
      case "calculator":
        return <HLBResultMeter />;
      case "simulator":
        return <MixingBeaker />;
      case "ratios":
        return <RatiosTable />;
      case "names":
        return <TradeNames />;
      case "safety":
        return <SafetyStandards />;
      case "quiz":
        return <ChemistryQuiz />;
      case "bot":
        return <KozmetikBot />;
      case "admin_dashboard":
        return <AdminDashboard />;
      default:
        return <Home onPageChange={handlePageChange} orgName={orgName} devName={devName} />;
    }
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case "home": return "الرئيسية والمؤشرات";
      case "skin": return "العناية بالبشرة والأنسجة";
      case "hair": return "العناية بالشعر والكيراتين";
      case "makeup": return "صياغة مستحضرات المكياج";
      case "oils": return "قوانين خلط الزيوت العلمية";
      case "calculator": return "حاسبة HLB الفنيّة";
      case "simulator": return "محاكاة خلط الأطوار الحيوية";
      case "ratios": return "لائحة نسب المواد الآمنة";
      case "names": return "قاموس الأسماء التجارية";
      case "safety": return "مخاطر السلامة والمعايير المصنعية";
      case "quiz": return "مباراة تقييم كيمياء التجميل";
      case "bot": return "المعلم البرمجي الكاشف للحالات";
      case "admin_dashboard": return "لوحة تحكم المشرف وقنوات مراقبة النشاط";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex text-slate-800" dir="rtl">
      
      {/* Responsive Sidebar */}
      <Sidebar 
        currentPage={currentPage}
        onPageChange={handlePageChange}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        orgName={orgName}
        devName={devName}
      />

      {/* Main Panel Content Canvas */}
      <div className="flex-1 flex flex-col min-h-screen lg:mr-72">
        
        {/* Top bar for title info */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4.5 flex items-center justify-between shadow-xs">
          
          {/* Menu button placeholder to allocate spacing on mobile */}
          <div className="w-10 h-10 lg:hidden shrink-0"></div>

          <h2 className="text-sm md:text-base font-black text-slate-900 tracking-tight flex items-center gap-1.5 leading-normal">
            ⚙️ {getPageTitle()}
          </h2>

          <div className="text-[10px] md:text-xs font-bold text-slate-500 bg-slate-50 px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs select-none">
            🏛️ الهيئة العامة للمهندسين الكيميائيين بالبصرة
          </div>

        </header>

        {/* PWA App Installation Widget */}
        <PWAInstaller />

        {/* Selected Screen Outer Container */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto pb-16">
          {renderCurrentPage()}
        </main>
      </div>

    </div>
  );
}
