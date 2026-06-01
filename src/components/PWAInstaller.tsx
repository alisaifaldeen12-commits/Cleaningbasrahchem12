import React, { useState, useEffect } from "react";
import { Download, Share2, PlusSquare, Smartphone, X, CheckSquare, Sparkles } from "lucide-react";

export default function PWAInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showIosModal, setShowIosModal] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    // Check if already running as standalone app
    const isStandaloneMode = 
      window.matchMedia('(display-mode: standalone)').matches || 
      (window.navigator as any).standalone === true;
    
    setIsStandalone(isStandaloneMode);

    // Listen to native install prompt trigger
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Track state on successful install
    const handleAppInstalled = () => {
      setIsStandalone(true);
      setIsInstallable(false);
      setDeferredPrompt(null);
      console.log('PWA was installed successfully!');
    };

    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const initInstallFlow = async () => {
    // Detect iOS system
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    
    if (isIOS) {
      setShowIosModal(true);
      return;
    }

    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsStandalone(true);
        setIsInstallable(false);
        setDeferredPrompt(null);
      }
    } else {
      // General feedback if no prompt event is active
      alert("💡 لتثبيت المنصة على جهازك:\n- على أندرويد/كروم: انقر على النقاط الثلاث بالأعلى ثم اختر 'تثبيت التطبيق'.\n- على آيفون/سفاري: انقر على زر 'مشاركة' ثم اختر 'إضافة للشاشة الرئيسية'.");
    }
  };

  // If already running in standalone (as a desktop/mobile app), render a beautiful status tag
  if (isStandalone) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4">
        <div className="bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 p-3 rounded-2xl flex items-center justify-center gap-2 text-xs font-black animate-fade-in">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>✓ تم تشغيل التطبيق بنجاح عبر النظام المدمج للأجهزة (PWA) - تصفح سريع وبدون إنترنت نشط!</span>
        </div>
      </div>
    );
  }

  // Do not render anything if banner is dismissed manually
  if (!showBanner) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4">
      <div className="bg-gradient-to-r from-emerald-900 via-teal-950 to-slate-900 border border-emerald-700/30 rounded-2xl shadow-xl p-4 md:p-5 text-white flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden animate-fade-in group">
        
        {/* Glow styling effects */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all duration-300"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/15 transition-all duration-300"></div>

        {/* Content Section */}
        <div className="flex items-start md:items-center gap-3.5 relative z-10 w-full md:w-auto">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20 shrink-0">
            <Download className="w-5 h-5 animate-bounce" />
          </div>
          <div className="space-y-1 text-right">
            <h4 className="text-sm font-black text-white flex items-center gap-1.5 leading-tight">
              📲 تثبيت منصة علوم التجميل بالبصرة على جهازك!
            </h4>
            <p className="text-[11px] text-slate-300 font-semibold leading-relaxed">
              قم بتنزيل المنصة كبرنامج مستقل على هاتفك أو حاسوبك للتشغيل الفوري السريع، والاستخدام المباشر دون إنترنت معملياً.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end relative z-10">
          <button
            onClick={initInstallFlow}
            className="w-full md:w-auto px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl transition-all shadow-md active:scale-97 flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4" />
            تثبيت التطبيق الآن
          </button>
          
          <button
            onClick={() => setShowBanner(false)}
            className="p-2.5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-xl transition-colors cursor-pointer"
            aria-label="Dismiss Banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Apple iOS Step-by-Step Instruction Modal */}
        {showIosModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" dir="rtl">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-sm w-full space-y-6 text-white text-right relative shadow-2xl">
              
              <button 
                onClick={() => setShowIosModal(false)}
                className="absolute top-4 left-4 p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2 text-center pb-3 border-b border-slate-800">
                <Smartphone className="w-12 h-12 text-amber-400 mx-auto" />
                <h3 className="text-base font-black text-white">تثبيت المنصة على آيفون وآيباد</h3>
                <p className="text-[11px] text-zinc-400 font-bold">اتبع هذه الخطوات البسيطة لتثبيت التطبيق عبر متصفح سفاري (Safari):</p>
              </div>

              {/* IOS Arabic Steps Checklist */}
              <div className="space-y-4">
                
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xs shrink-0 font-mono">1</div>
                  <div className="space-y-1 text-xs">
                    <p className="font-extrabold text-slate-200">افتح شريط المشاركة الأسفل</p>
                    <p className="text-[10.5px] text-zinc-400 flex items-center gap-1">
                      انقر على أيقونة المشاركة <Share2 className="w-3.5 h-3.5 inline text-blue-400" /> في متصفح سفاري.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xs shrink-0 font-mono">2</div>
                  <div className="space-y-1 text-xs">
                    <p className="font-extrabold text-slate-200">اختر 'إضافة إلى الصفحة الرئيسية'</p>
                    <p className="text-[10.5px] text-zinc-400 flex items-center gap-1 flex-wrap">
                      اسحب للأعلى ثم اختر <PlusSquare className="w-3.5 h-3.5 inline text-amber-400" /> "إضافة إلى الصفحة الرئيسية" (Add to Home Screen).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-xs shrink-0 font-mono">3</div>
                  <div className="space-y-1 text-xs">
                    <p className="font-extrabold text-slate-200">انقر على 'إضافة' بالأعلى</p>
                    <p className="text-[10.5px] text-zinc-400 flex items-center gap-1">
                      انقر على زر وبند <span className="text-emerald-400 font-extrabold">"إضافة" (Add)</span> في الزاوية العلوية اليمنى.
                    </p>
                  </div>
                </div>

              </div>

              <button
                onClick={() => setShowIosModal(false)}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-lg transition-transform active:scale-97 cursor-pointer"
              >
                حسنًا، فهمت الطريقة
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
