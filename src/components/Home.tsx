import React from "react";
import LogoImage from "../assets/images/basra_chem_logo_1780319258986.png";
import { 
  Sparkles, 
  Beaker, 
  Calculator, 
  Bot, 
  Award, 
  Flame, 
  Activity, 
  ShieldCheck, 
  FileCheck,
  Download,
  Github,
  Globe,
  FileArchive
} from "lucide-react";

interface HomeProps {
  onPageChange: (page: string) => void;
  orgName: string;
  devName: string;
}

export default function Home({ onPageChange, orgName, devName }: HomeProps) {
  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      
      {/* Premium Elegant Welcome Banner / Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 text-white border border-emerald-800/30 shadow-2xl p-8 md:p-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
        
        <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-10">
          {/* Prominent Logo */}
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 bg-emerald-500/25 rounded-full blur-lg animate-pulse"></div>
            <img 
              src={LogoImage} 
              alt="شعار الهيئة" 
              className="relative w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-amber-500/70 shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex-1 text-center md:text-right space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-900/50 border border-emerald-500/30 text-amber-400 text-xs font-bold rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              المنصة الكيميائية التعليمية الرسمية بالبصرة
            </div>
            
            <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight leading-normal">
              منصة المعارف والعلوم الكيميائية للتجميل
            </h2>
            
            <p className="text-slate-300 text-sm md:text-base font-medium leading-relaxed max-w-3xl">
              بسم الله الرحمن الرحيم. ترحب بكم الهيئة التشريعية الاستشارية للمهندسين الكيميائيين في البصرة عبر هذه النافذة العلمية المتطورة لتدريب وتمكين الكوادر على أسس وقوانين صياغة النظم والمستحلبات التجميلية والعناية بالشعر والبشرة بالطرق المعملية الصحيحة والمعايير الدولية.
            </p>

            {/* Attribution Credits */}
            <div className="pt-3 flex flex-wrap justify-center md:justify-start gap-4 text-xs font-bold text-gray-200">
              <span className="px-3.5 py-2 bg-slate-950/40 rounded-lg border border-slate-800 flex items-center gap-1.5 shadow-md">
                <FileCheck className="w-4 h-4 text-amber-500" />
                تبعية: <span className="text-emerald-400">{orgName}</span>
              </span>
              <span className="px-3.5 py-2 bg-slate-950/40 rounded-lg border border-slate-800 flex items-center gap-1.5 shadow-md">
                <Award className="w-4 h-4 text-amber-500" />
                تطوير وهندسة: <span className="text-amber-400" dir="ltr">{devName}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Bento Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div 
          onClick={() => onPageChange("skin")} 
          className="bg-white hover:bg-emerald-50/20 p-5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer group hover:-translate-y-1 transition-all duration-300 text-center md:text-right flex flex-col justify-between"
        >
          <div className="flex justify-between items-center mb-3">
            <span className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">تركيبات</span>
          </div>
          <div>
            <span className="text-2xl font-black text-emerald-850">12+ صيغة</span>
            <p className="text-xs text-slate-500 font-bold mt-1">البشرة والأدمة وروتين الدعم</p>
          </div>
        </div>

        <div 
          onClick={() => onPageChange("hair")} 
          className="bg-white hover:bg-teal-50/20 p-5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer group hover:-translate-y-1 transition-all duration-300 text-center md:text-right flex flex-col justify-between"
        >
          <div className="flex justify-between items-center mb-3">
            <span className="p-2.5 bg-teal-100 text-teal-750 rounded-xl group-hover:scale-110 transition-transform duration-300">
              <Activity className="w-5 h-5" />
            </span>
            <span className="text-xs font-black text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full">ألياف</span>
          </div>
          <div>
            <span className="text-2xl font-black text-teal-850">8+ صيغ</span>
            <p className="text-xs text-slate-500 font-bold mt-1">الشامبو وصحة بصيلة الكيراتين</p>
          </div>
        </div>

        <div 
          onClick={() => onPageChange("ratios")} 
          className="bg-white hover:bg-amber-50/20 p-5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer group hover:-translate-y-1 transition-all duration-300 text-center md:text-right flex flex-col justify-between"
        >
          <div className="flex justify-between items-center mb-3">
            <span className="p-2.5 bg-amber-100 text-amber-700 rounded-xl group-hover:scale-110 transition-transform duration-300">
              <Calculator className="w-5 h-5" />
            </span>
            <span className="text-xs font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">مرجع</span>
          </div>
          <div>
            <span className="text-2xl font-black text-slate-800">30+ مادة</span>
            <p className="text-xs text-slate-500 font-bold mt-1">المعايير والنسب الكوزميتيكية المكتوبة</p>
          </div>
        </div>

        <div 
          onClick={() => onPageChange("oils")} 
          className="bg-white hover:bg-orange-50/20 p-5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer group hover:-translate-y-1 transition-all duration-300 text-center md:text-right flex flex-col justify-between"
        >
          <div className="flex justify-between items-center mb-3">
            <span className="p-2.5 bg-orange-100 text-orange-700 rounded-xl group-hover:scale-110 transition-transform duration-300">
              <Flame className="w-5 h-5" />
            </span>
            <span className="text-xs font-black text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">طبيعة</span>
          </div>
          <div>
            <span className="text-2xl font-black text-orange-850">علم مصنف</span>
            <p className="text-xs text-slate-500 font-bold mt-1">قوانين دمج الزيوت الحارة والباردة</p>
          </div>
        </div>

      </div>

      {/* Navigation Shortcuts - Fast Tools View */}
      <div>
        <h3 className="text-lg font-black text-slate-900 border-r-4 border-amber-500 pr-3.5 mb-5 flex items-center gap-2">
          ⚙️ مختبر العلوم التجميلية التفاعلي بالبصرة
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div 
            onClick={() => onPageChange("calculator")}
            className="flex flex-col bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-xl rounded-2xl p-6 transition-all duration-300 cursor-pointer group hover:-translate-y-1.5"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
              <Calculator className="w-6 h-6" />
            </div>
            <h4 className="text-base font-black text-slate-900 mb-2">حاسبة HLB الفنية الكيميائية</h4>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed mb-4 flex-1">
              أداة رياضية فذة لحساب الرقم الدقيق لـ HLB (التوازن المحب والمقاوم للماء) لمزيج المستحلبات، لمعرفة ملاءمة وصلاحية استقرار الخليط كمنتج رطب أو زيتي مستقر.
            </p>
            <span className="text-xs font-black text-emerald-600 group-hover:translate-x-[-4px] transition-transform duration-200">ادخل الحاسبة ←</span>
          </div>

          <div 
            onClick={() => onPageChange("simulator")}
            className="flex flex-col bg-white border border-slate-100 hover:border-amber-200 hover:shadow-xl rounded-2xl p-6 transition-all duration-300 cursor-pointer group hover:-translate-y-1.5"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
              <Beaker className="w-6 h-6" />
            </div>
            <h4 className="text-base font-black text-slate-900 mb-2">محاكاة خلط الأطوار معملياً</h4>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed mb-4 flex-1">
              مختبر افتراضي لضبط نسب أطوار المواد (ماء، زيت، عوامل استحلاب، مواد حفظ) والتدقيق الرقمي في كفاءة تجانس المستحضر ومعرفة ثباته وتلقي تنبيهات الخبراء.
            </p>
            <span className="text-xs font-black text-amber-600 group-hover:translate-x-[-4px] transition-transform duration-200">افتح المحاكاة ←</span>
          </div>

          <div 
            onClick={() => onPageChange("bot")}
            className="flex flex-col bg-white border border-slate-100 hover:border-indigo-250 hover:shadow-xl rounded-2xl p-6 transition-all duration-300 cursor-pointer group hover:-translate-y-1.5"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
              <Bot className="w-6 h-6" />
            </div>
            <h4 className="text-base font-black text-slate-900 mb-2">برمجية المعلم الكيميائي الخبير</h4>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed mb-4 flex-1">
              بوت معارف تجميل مبرمج محلياً (يعمل كلياً بدون إنترنت ودون حاجة لـ AI) ليجيبك بدقة وفي أجزاء ميكروية من الثانية عن أسئلتك الكيميائية المعقدة وصياغة المستحضرات.
            </p>
            <span className="text-xs font-black text-indigo-600 group-hover:translate-x-[-4px] transition-transform duration-200">اسأل المعلم الخبير ←</span>
          </div>

        </div>
      </div>

      {/* Safety Highlight Badge */}
      <div className="p-6 bg-amber-50 border border-amber-200/60 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-amber-900">
        <div className="flex items-center gap-3">
          <span className="p-2.5 bg-amber-100 rounded-xl text-amber-700">
            <ShieldCheck className="w-6 h-6" />
          </span>
          <div>
            <h4 className="text-sm font-black">دستور السلامة والأمان</h4>
            <p className="text-xs text-amber-800 font-semibold mt-0.5">اتبع دائماً معايير النظافة والتعقيم وقواعد خلو الأواني من الرطوبة.</p>
          </div>
        </div>
        <button 
          onClick={() => onPageChange("safety")}
          className="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-black tracking-tight shadow-md transition-colors"
        >
          تفقد المعايير الدولية ⚠️
        </button>
      </div>

      {/* Download Project & Deployment Guide Card */}
      <div id="download-project-section" className="p-6 md:p-8 bg-slate-900 text-white rounded-3xl border border-emerald-500/20 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="space-y-2 flex-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-black">
              <FileArchive className="w-4 h-4" />
              تصدير وحفظ الشيفرة المصدرية للمشروع كلياً
            </span>
            <h3 className="text-xl font-black text-white">تحميل ملفات المشروع بصيغة ZIP للنشر على Netlify</h3>
            <p className="text-xs text-zinc-300 font-semibold leading-relaxed max-w-3xl">
              إذا كنت تواجه مشكلة في ربط حسابك بـ GitHub مباشرة من المنصة (خاصة على الهواتف المحمولة)، يمكنك الآن تحميل كامل ملفات الكود المصدري المحدث لهذا التطبيق بضغطة زر واحدة كملف مضغوط (.zip)، ثم رفعه وحفظه على حسابك الخاص في GitHub ونشره بسهولة على Netlify.
            </p>
          </div>

          <a 
            href="/project.zip" 
            download="basra_cosmetics_project.zip"
            className="px-6 py-4 bg-amber-400 hover:bg-amber-505 hover:bg-amber-500 text-slate-950 hover:scale-103 active:scale-97 font-black text-xs md:text-sm rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 w-full md:w-auto text-center"
          >
            <Download className="w-5 h-5 mx-auto md:mx-0" />
            <span>تحميل الكود بـ صيغة ZIP فوراً</span>
          </a>
        </div>

        {/* Deploy Step-by-Step Guide */}
        <div className="space-y-4">
          <h4 className="text-sm font-black text-emerald-400 flex items-center gap-1.5">
            <Globe className="w-4 h-4" />
            خطوات سريعة لربط الكود بـ GitHub ونشره على Netlify مجاناً:
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
            
            <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center text-xs font-black border border-amber-500/30">1</span>
                <strong className="text-white font-black">إنشاء مستودع ورفع الملف</strong>
              </div>
              <p className="text-zinc-400 leading-relaxed text-[11px] text-right">
                نزّل ملف الـ <strong>ZIP</strong>، وافتح موقع <span className="font-mono text-zinc-300">GitHub.com</span>. أنشئ مستودعاً جديداً (Repository) باسم مناسب، ثم ارفع ملفات هذا التطبيق إليه لتكون محفوظة بالكامل برمجياً.
              </p>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center text-xs font-black border border-emerald-500/30">2</span>
                <strong className="text-white font-black">الربط بمنصة Netlify</strong>
              </div>
              <p className="text-zinc-400 leading-relaxed text-[11px] text-right">
                سجّل الدخول على منصة <span className="font-mono text-zinc-300">netlify.com</span>، واضغط على <strong>Add new site</strong> ثم اختر <strong>Import from GitHub</strong> وقم بتمكين المنصة للوصول لمستودع مشروعك على GitHub.
              </p>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center text-xs font-black border border-blue-500/30">3</span>
                <strong className="text-white font-black">إعدادات البناء والنشر</strong>
              </div>
              <p className="text-zinc-400 leading-relaxed text-[11px] text-right">
                أدخل إعدادات البناء التالية عند الطلب:
                <br />
                • أمر البناء: <code className="bg-slate-900 border border-slate-800 px-1 rounded text-amber-400 font-mono text-[10px]">npm run build</code>
                <br />
                • مجلد النشر المخرج: <code className="bg-slate-900 border border-slate-800 px-1.5 rounded text-amber-400 font-mono text-[10px]">dist</code>
                <br />
                واضغط على <strong>Deploy</strong> ليصبح تطبيقك بالكامل حياً وعاماً برابط مجاني متاح للجميع!
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
