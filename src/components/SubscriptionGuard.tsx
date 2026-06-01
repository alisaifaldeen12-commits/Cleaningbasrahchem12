import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  ShieldAlert, 
  Lock, 
  PhoneCall, 
  Sparkles, 
  RefreshCw, 
  Key, 
  Eye, 
  EyeOff, 
  Mail, 
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Clock,
  Sparkle
} from "lucide-react";

// Register custom type for activity logs
export interface ActivityLog {
  id: string;
  email: string;
  action: string;
  timestamp: number;
  details: string;
}

export interface AuthContextType {
  userEmail: string | null;
  isAdmin: boolean;
  isActivated: boolean;
  login: (email: string) => void;
  logout: () => void;
  isTrialExpired: boolean;
  trialStart: number | null;
  activateApp: (code: string) => boolean;
  logActivity: (action: string, details: string) => void;
  resetTrial: () => void;
  simulateExpired: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider via SubscriptionGuard");
  }
  return context;
}

interface SubscriptionGuardProps {
  children: React.ReactNode;
}

export default function SubscriptionGuard({ children }: SubscriptionGuardProps) {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isActivated, setIsActivated] = useState<boolean>(false);
  const [trialStart, setTrialStart] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(Date.now());
  const [showNumber, setShowNumber] = useState<boolean>(false);
  const [activationCodeInput, setActivationCodeInput] = useState<string>("");
  const [activationError, setActivationError] = useState<string | null>(null);
  const [loginEmailInput, setLoginEmailInput] = useState<string>("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const trialDurationMs = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

  // Initialize and load persisted configuration
  useEffect(() => {
    // 1. Check logged-in user
    const loggedUser = localStorage.getItem("basra_cosmetics_logged_user");
    if (loggedUser) {
      setUserEmail(loggedUser);
    }

    // 2. Check activation status
    const activatedStatus = localStorage.getItem("basra_cosmetics_activated") === "true";
    setIsActivated(activatedStatus);

    // 3. Check trial timer
    const storedStart = localStorage.getItem("basra_cosmetics_trial_start");
    if (!storedStart) {
      const now = Date.now();
      localStorage.setItem("basra_cosmetics_trial_start", now.toString());
      setTrialStart(now);
    } else {
      setTrialStart(Number(storedStart));
    }

    // 4. Prepopulate logs with realistic demo entries for the admin if first time
    const existingLogs = localStorage.getItem("basra_cosmetics_logs");
    if (!existingLogs) {
      const demoLogs: ActivityLog[] = [
        {
          id: "demo-1",
          email: "engineer.basra.chem@gmail.com",
          action: "حاسبة HLB الفنيّة",
          timestamp: Date.now() - 3 * 3600 * 1000,
          details: "حساب مؤشر التوازن لطور الشامبو الرغوي بنجاح (HLB = 11.4)"
        },
        {
          id: "demo-2",
          email: "fatima.cosmetics@outlook.com",
          action: "علم الزيوت الكيميائي",
          timestamp: Date.now() - 2.5 * 3600 * 1000,
          details: "قراءة معايير اليود والرقم الهيدروجيني لزيت اللوز الحلو الطبيعي"
        },
        {
          id: "demo-3",
          email: "alisaifaldeen12@gmail.com",
          action: "لوحة التحكم",
          timestamp: Date.now() - 1.5 * 3600 * 1000,
          details: "استعراض لوحة الإدارة الفنية وفحص سلامة الأطوار"
        },
        {
          id: "demo-4",
          email: "zahraa.basra.formulator@gmail.com",
          action: "العناية بالبشرة",
          timestamp: Date.now() - 40 * 60 * 1000,
          details: "تصفح ومراجعة صيغ كريم البشرة الجافة 2026 وحساب SPF"
        },
        {
          id: "demo-5",
          email: "ahmed.cosm.eng@yahoo.com",
          action: "اختبار كيمياء التجميل",
          timestamp: Date.now() - 10 * 60 * 1000,
          details: "أكمل الاختبار التشخيصي بنسبة نجاح 90٪ وحصل على شهادة الهيئة"
        }
      ];
      localStorage.setItem("basra_cosmetics_logs", JSON.stringify(demoLogs));
    }

    // Interval to refresh time clocks dynamically
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Utility method to append activity logs
  const logActivity = (action: string, details: string, emailOverride?: string) => {
    const activeEmail = emailOverride || userEmail || "مجهول";
    const currentLogsStr = localStorage.getItem("basra_cosmetics_logs") || "[]";
    try {
      const logsList: ActivityLog[] = JSON.parse(currentLogsStr);
      const newLog: ActivityLog = {
        id: "log-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4),
        email: activeEmail,
        action,
        timestamp: Date.now(),
        details
      };
      logsList.unshift(newLog);
      // Keep max 1000 logs for memory performance
      if (logsList.length > 1000) {
        logsList.pop();
      }
      localStorage.setItem("basra_cosmetics_logs", JSON.stringify(logsList));
    } catch (e) {
      console.error("Error writing activity logs:", e);
    }
  };

  // Login handler
  const login = (email: string) => {
    const trimmed = email.trim().toLowerCase();
    
    // Simple email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setLoginError("الرجاء إدخال بريد إلكتروني أكاديمي أو مهني صالح.");
      return;
    }

    setUserEmail(trimmed);
    localStorage.setItem("basra_cosmetics_logged_user", trimmed);
    setLoginError(null);
    setLoginEmailInput("");

    // Register active user in user directory
    const usersStr = localStorage.getItem("basra_cosmetics_users") || "[]";
    try {
      let usersList = JSON.parse(usersStr);
      const index = usersList.findIndex((u: any) => u.email === trimmed);
      if (index === -1) {
        usersList.push({
          email: trimmed,
          firstLogin: Date.now(),
          lastActive: Date.now()
        });
      } else {
        usersList[index].lastActive = Date.now();
      }
      localStorage.setItem("basra_cosmetics_users", JSON.stringify(usersList));
    } catch (err) {
      console.error("Error managing users dir:", err);
    }

    logActivity("تسجيل الدخول", "تم تسجيل دخول مستخدم جديد للمنصة بنجاح عبر " + trimmed, trimmed);
  };

  // Logout handler
  const logout = () => {
    if (userEmail) {
      logActivity("تسجيل الخروج", "تم تدوير وحفظ ملف الجلسة وتسجيل الخروج.");
    }
    setUserEmail(null);
    localStorage.removeItem("basra_cosmetics_logged_user");
  };

  // Activation processor (Code is asdfghjkl)
  const activateApp = (code: string): boolean => {
    const processedCode = code.trim().toLowerCase();
    if (processedCode === "asdfghjkl") {
      setIsActivated(true);
      localStorage.setItem("basra_cosmetics_activated", "true");
      setActivationError(null);
      setActivationCodeInput("");
      logActivity("تنشيط برمز الدخول", "تم تفعيل تطبيق علوم التجميل بالرمز السري المباشر (asdfghjkl) بنجاح!");
      return true;
    } else {
      setActivationError("رمز التفعيل غير دقيق! يرجى الاستعلام من إدارة الهيئة بالبصرة.");
      return false;
    }
  };

  const resetTrial = () => {
    const now = Date.now();
    localStorage.setItem("basra_cosmetics_trial_start", now.toString());
    setTrialStart(now);
    setCurrentTime(now);
    logActivity("تصفير العداد", "تم تصفير وإعادة تشغيل فترة اليوم المجاني بنجاح كإجراء مشرف.");
  };

  const simulateExpired = () => {
    const expiredTime = Date.now() - (25 * 60 * 60 * 1000);
    localStorage.setItem("basra_cosmetics_trial_start", expiredTime.toString());
    setTrialStart(expiredTime);
    setCurrentTime(Date.now());
    logActivity("محاكاة انتهاء الصلاحية", "تم محاكاة انتهاء اليوم المجاني للتفتيش والمعاينة.");
  };

  // Check trial expiration state
  const elapsed = trialStart ? currentTime - trialStart : 0;
  const isTrialExpired = elapsed > trialDurationMs;
  const isLocked = isTrialExpired && !isActivated;

  // Humanized hours left indicator
  const getRemainingTimeStr = () => {
    if (!trialStart) return "تحت الحساب...";
    const remainingMs = trialDurationMs - elapsed;
    if (remainingMs <= 0) return "منتهي الصلاحية ❌";

    const remainingHrs = Math.floor(remainingMs / (1000 * 60 * 60));
    const remainingMins = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${remainingHrs} ساعة و ${remainingMins} دقيقة`;
  };

  const rawPhone = "07806053200";
  const maskedPhone = "0780XXXX200";

  const handleWhatsAppAction = () => {
    const textMsg = encodeURIComponent(
      `مرحباً بالهيئة العامة للمهندسين الكيميائيين بالبصرة. أود الاشتراك الرسمي في منصة علوم التجميل مقابل 9 دولارات شهرياً لتفعيل حسابي المعتمد: ${userEmail || ""}`
    );
    window.open(`https://wa.me/9647806053200?text=${textMsg}`, "_blank");
  };

  const isAdmin = userEmail?.toLowerCase() === "alisaifaldeen12@gmail.com";

  // Provide state contexts
  const authValue: AuthContextType = {
    userEmail,
    isAdmin,
    isActivated,
    login,
    logout,
    isTrialExpired,
    trialStart,
    activateApp,
    logActivity,
    resetTrial,
    simulateExpired
  };

  // Render Authentication overlay if no email is logged in
  if (!userEmail) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 md:p-8" dir="rtl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(4,120,87,0.15),transparent_45%)] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(245,158,11,0.06),transparent_40%)] pointer-events-none"></div>
        
        <div className="max-w-md w-full bg-slate-900 border border-emerald-500/10 p-6 md:p-8 rounded-3xl shadow-2xl space-y-6 relative overflow-hidden text-right">
          
          <div className="space-y-2 text-center relative border-b border-zinc-800/60 pb-5">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-700 text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-950/50 mb-3 animate-pulse">
              <Mail className="w-8 h-8" />
            </div>
            
            <h2 className="text-xl font-black text-white leading-tight">
              بوابة تسجيل دخول المهندسين الكيميائيين
            </h2>
            <p className="text-[11px] text-zinc-400 font-bold max-w-xs mx-auto">
              مرحباً بك في المنصة المعتمدة للهيئة العامة للمهندسين الكيميائيين بالبصرة. يرجى كتابة بريدك الإلكتروني لتنشيط وتصفح أدلة كيمياء التجميل.
            </p>
          </div>

          {/* Form wrapper */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              login(loginEmailInput);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label className="text-xs font-black text-zinc-300 block">البريد الإلكتروني المهني:</label>
              <div className="relative">
                <input
                  type="email"
                  value={loginEmailInput}
                  onChange={(e) => setLoginEmailInput(e.target.value)}
                  placeholder="example@gmail.com"
                  className="w-full pl-3 pr-10 py-3 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500 font-mono text-left tracking-wide"
                  required
                />
                <span className="absolute right-3.5 top-3 text-slate-500">
                  @
                </span>
              </div>
              {loginError && (
                <p className="text-[10px] text-rose-400 font-bold animate-pulse leading-normal">
                  ⚠️ {loginError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-650 hover:from-emerald-700 hover:to-teal-700 text-slate-950 hover:text-white bg-amber-400 font-black text-xs rounded-xl shadow-lg transition-all transform active:scale-97 flex items-center justify-center gap-1.5 cursor-pointer text-slate-950 font-black"
            >
              <span>تسجيل الدخول والتصفح الآمن</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Guidelines on free-trial disclaimer */}
          <div className="p-3 bg-slate-950/50 border border-slate-800/50 rounded-xl flex items-start gap-2 text-[10.5px] text-zinc-400 font-semibold leading-relaxed">
            <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>تسجيل الدخول يمنحك فترة تجربية حرة تبلغ <strong>24 ساعة كاملة</strong> لتصفح وحساب كافة مدخلات ومخرجات الصياغة التجميلية الكامنة.</span>
          </div>

          <div className="pt-2 text-center border-t border-slate-805 text-[9px] text-zinc-500 font-bold select-none">
            © {new Date().getFullYear()} الهيئة العامة بالبصرة. جميع حقوق الصياغة والنشر وخصوصية الأعضاء كليا محفوظة.
          </div>

        </div>
      </div>
    );
  }

  // Render Gate Activation Overlay if trial has expired and not permanently activated
  if (isLocked) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 md:p-8 text-right" dir="rtl">
        <div className="max-w-xl w-full bg-slate-900 border-2 border-emerald-500/20 p-6 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden space-y-6">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl -ml-20 -mb-20"></div>

          {/* Glowing lock header */}
          <div className="text-center relative">
            <div className="w-16 h-16 bg-slate-950 border-2 border-amber-500/40 rounded-full flex items-center justify-center mx-auto text-amber-500 shadow-xl mb-3 animate-pulse">
              <Lock className="w-8 h-8" />
            </div>
            <span className="px-3 py-1 bg-rose-950/60 border border-rose-500/30 text-rose-300 text-[10px] font-black rounded-full uppercase tracking-wider">
              انتهت فترة التصفح المجانية (24 ساعة)
            </span>
            <h2 className="text-xl md:text-2xl font-black text-white mt-3 pb-1">
              مطلوب تفعيل الاشتراك الكيميائي للمنصة
            </h2>
            <div className="h-1 w-12 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mt-2 rounded-full"></div>
          </div>

          {/* Price Tag Details block */}
          <div className="bg-slate-950 p-4.5 rounded-xl border border-slate-800 text-center space-y-1 relative">
            <span className="text-zinc-500 text-[10px] font-black block">رسوم تفعيل التطبيق والخدمات:</span>
            <strong className="text-3xl font-mono font-black text-amber-400 tracking-tight block">
              9$ <span className="text-xs text-white font-sans font-bold">/ شهرياً فقط</span>
            </strong>
            <p className="text-[10px] text-zinc-400 font-bold leading-relaxed max-w-sm mx-auto">
              تذهب هذه المساهمة الكيميائية بالكامل لتحصين خوادم الدليل، وتثبيت التقييم، وتحديث لوحة الـ HLB ومواصلة العمل الاستشاري المطور بالبصرة.
            </p>
          </div>

          {/* Form to submit activation code */}
          <div className="space-y-3.5 bg-slate-950/40 rounded-2xl p-4.5 border border-slate-800/80">
            <strong className="text-xs font-black text-white flex items-center gap-1.5 justify-end">
              <span>هل تملك رمز التفعيل بالفعل؟</span>
              <Key className="w-4 h-4 text-emerald-400" />
            </strong>
            <p className="text-[10.5px] text-zinc-400 font-bold leading-normal">
              أدخل رمز التفعيل أو الرمز التنشيطي الممنوح لك من قبل الإدارة لتفعيل نسختك بالكامل فوراً:
            </p>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                activateApp(activationCodeInput);
              }}
              className="flex gap-2.5 mt-2"
            >
              <input
                type="text"
                value={activationCodeInput}
                onChange={(e) => setActivationCodeInput(e.target.value)}
                placeholder="أدخل رمز التفعيل (مثال: asdfghjkl)"
                className="flex-1 px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-center tracking-widest text-white focus:outline-none focus:border-amber-500"
                required
              />
              <button
                type="submit"
                className="px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-md transition-all active:scale-97 cursor-pointer shrink-0"
              >
                تفعيل الآن
              </button>
            </form>

            {activationError && (
              <p className="text-[10px] text-rose-400 font-extrabold animate-pulse leading-normal pt-1.5 text-center">
                ⚠️ {activationError}
              </p>
            )}
          </div>

          {/* Contact support number toggle */}
          <div className="space-y-3.5">
            <p className="text-[11px] text-slate-300 font-bold leading-relaxed text-center">
              لشراء رمز التفعيل الفوري كعضو كيميائي مسجل، يرجى مراسلة دعم الهيئة على قناة الواتساب الرسمية:
            </p>

            <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex items-center justify-between gap-3 max-w-md mx-auto">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                  <PhoneCall className="w-4 h-4 animate-pulse" />
                </span>
                <div className="text-right">
                  <span className="text-[8.5px] text-zinc-500 font-extrabold block">رقم الدعم بالواتساب (مخفي للسلامة)</span>
                  <strong className="text-sm font-mono font-black text-slate-200 tracking-wider">
                    {showNumber ? rawPhone : maskedPhone}
                  </strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowNumber(!showNumber)}
                className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-zinc-400 hover:text-white rounded-lg text-[10px] font-black transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>{showNumber ? "إخفاء" : "أظهر الرقم المعتمد"}</span>
              </button>
            </div>

            {/* Click to WhatsApp Chat */}
            <button
              onClick={handleWhatsAppAction}
              className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-650 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-xs rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all transform active:scale-97 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              مراسلة الدعم والاشتراك الفوري عبر واتساب
            </button>
          </div>

          <div className="border-t border-slate-800/40 pt-4 flex flex-col md:flex-row items-center justify-between gap-2.5 text-[9.5px] text-zinc-500 font-bold">
            <div>© الهيئة العامة للمهندسين الكيميائيين. كافة الحقوق محفوظة.</div>
            <button
              onClick={logout}
              className="text-rose-400 hover:text-rose-300 underline font-extrabold cursor-pointer"
            >
              التبديل أو تسجيل بريد آخر
            </button>
          </div>

          {/* Admin / Reviewer bypass module for convenience */}
          <div className="pt-2.5 border-t border-zinc-900 flex justify-center gap-3">
            <button
              onClick={resetTrial}
              className="px-3.5 py-1.5 bg-slate-950 text-emerald-500 rounded-lg text-[9px] font-black border border-slate-800 hover:bg-slate-900 transition-all cursor-pointer"
            >
              تصفير فترة اليوم المجاني (للتدقيق والمعاينة)
            </button>
          </div>

        </div>
      </div>
    );
  }

  // If verified and active, expose children with context provider
  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
}
