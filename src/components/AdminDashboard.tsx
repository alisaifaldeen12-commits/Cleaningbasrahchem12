import React, { useState, useEffect } from "react";
import { useAuth, ActivityLog } from "./SubscriptionGuard";
import { 
  Users, 
  Activity, 
  Search, 
  RefreshCw, 
  Trash2, 
  ShieldCheck, 
  TrendingUp, 
  ShieldAlert, 
  UserCheck, 
  Calendar,
  Lock,
  Unlock,
  Sparkles,
  Info
} from "lucide-react";

export default function AdminDashboard() {
  const { 
    userEmail, 
    isActivated, 
    trialStart, 
    resetTrial, 
    simulateExpired, 
    logActivity 
  } = useAuth();

  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilterAction, setSelectedFilterAction] = useState("all");
  const [globalActivationState, setGlobalActivationState] = useState<boolean>(false);

  // Load latest stats & registers on mount
  useEffect(() => {
    loadLocalData();
  }, []);

  const loadLocalData = () => {
    // Load logs list
    const logsStr = localStorage.getItem("basra_cosmetics_logs") || "[]";
    try {
      setLogs(JSON.parse(logsStr));
    } catch (e) {
      console.error(e);
    }

    // Load users list
    const usersStr = localStorage.getItem("basra_cosmetics_users") || "[]";
    try {
      setRegisteredUsers(JSON.parse(usersStr));
    } catch (e) {
      console.error(e);
    }

    // Set globally activated configuration
    const act = localStorage.getItem("basra_cosmetics_activated") === "true";
    setGlobalActivationState(act);
  };

  // Toggle activation code globally bypassing trial bounds
  const handleToggleGlobalActivation = () => {
    const nextState = !globalActivationState;
    localStorage.setItem("basra_cosmetics_activated", nextState ? "true" : "false");
    setGlobalActivationState(nextState);
    logActivity("تغيير حالة التفعيل", nextState ? "تم تفعيل وتصريح التطبيق يدوياً من لوحة التحكم" : "تم إلغاء تفعيل التطبيق لتعود قيود الـ 24 ساعة");
    
    // Refresh parent state or reload page is simplest
    window.location.reload();
  };

  // Clear all security audit logs
  const handleClearAllLogs = () => {
    if (window.confirm("⚠️ هل أنت متأكد من تصفير ومسح كافة سجلات النشاط نهائياً؟")) {
      const emptyLogs: ActivityLog[] = [
        {
          id: "sys-init",
          email: "System",
          action: "تفليش السجل",
          timestamp: Date.now(),
          details: "تم مسح وتصفير كافة سجلات النشاط بواسطة المشرف الرئيسي."
        }
      ];
      localStorage.setItem("basra_cosmetics_logs", JSON.stringify(emptyLogs));
      setLogs(emptyLogs);
      logActivity("تصفير السجلات", "تم تنظيف لوحة سجل النشاط نهائياً.");
    }
  };

  // Inject a demo user to showcase logs flow
  const handleInjectDemoLog = () => {
    const demoUserEmails = [
      "hassan.mechanical@gmail.com",
      "noor.formulator99@yahoo.com",
      "basra.refinery.eng@oil.gov.iq",
      "sajad.shampoo.lab@outlook.com"
    ];
    const actions = [
      { act: "حاسبة HLB الفنيّة", det: "تم قياس توازن مستحلب مرطب الشاش بنسبة HLB = 12.3" },
      { act: "علم الزيوت الكيميائي", det: "تم استعراض قيم تصبن وموازين زيت الجوجوبا الذهبي" },
      { act: "اختبار كيمياء التجميل", det: "أكمل الاختبار التشخيصي للهيئة بنسبة نجاح 100٪ ممتاز" },
      { act: "العناية بالشعر", det: "تصفح ومراجعة صيغ كيراتين الشعر ومعالجة الأطراف من دليل البصرة" }
    ];

    const randomEmail = demoUserEmails[Math.floor(Math.random() * demoUserEmails.length)];
    const randomAction = actions[Math.floor(Math.random() * actions.length)];

    logActivity(randomAction.act, randomAction.det, randomEmail);
    loadLocalData();
  };

  // Filter and search query processing
  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesAction = selectedFilterAction === "all" || log.action === selectedFilterAction;

    return matchesSearch && matchesAction;
  });

  // Extract unique actions for filters list dropdown
  const uniqueActions = Array.from(new Set(logs.map(l => l.action)));

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString("ar-SA", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }) + " - " + new Date(timestamp).toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  const getRemainingTimeStr = () => {
    const elapsed = trialStart ? Date.now() - trialStart : 0;
    const remainingMs = (24 * 60 * 60 * 1000) - elapsed;
    if (remainingMs <= 0) return "منتهي الصلاحية ❌";
    const remainingHrs = Math.floor(remainingMs / (1000 * 60 * 60));
    const remainingMins = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${remainingHrs} ساعة و ${remainingMins} دقيقة مجانية`;
  };

  return (
    <div className="space-y-6 animate-fade-in text-right">
      
      {/* Admin Title badge area */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-950 rounded-2xl p-6 text-white border border-emerald-900/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-black">
              <ShieldCheck className="w-4 h-4" />
              <span>لوحة الإدارة والمشرف العام المعتمدة</span>
            </div>
            <h1 className="text-xl md:text-2xl font-black">
              لوحة تحكم فحص ومراقبة نشاط الكيميائيين
            </h1>
            <p className="text-[11px] text-zinc-300 font-bold max-w-2xl">
              أهلاً بك يا مهندس <strong>علي سيف الدين</strong>. تمنحك هذه اللوحة الحصرية إمكانية مراقبة كل نشاط مستخدم، والتحقق من حسابات الدخول، وتحرير حالة تنشيط المنصة بضغطة زر.
            </p>
          </div>

          <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl space-y-1 shrink-0 text-center">
            <span className="text-[9px] text-zinc-500 font-black block">حساب المشرف النشط</span>
            <span className="text-xs font-mono font-black text-amber-400">{userEmail}</span>
          </div>
        </div>
      </div>

      {/* Quick Statistics Panels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div className="space-y-0.5 text-right flex-1">
            <span className="text-[10px] text-slate-400 font-black block">الكيميائيون المسجلون</span>
            <strong className="text-xl font-mono font-black text-slate-900">
              {registeredUsers.length > 0 ? registeredUsers.length : 1} عضو
            </strong>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600 shrink-0">
            <Activity className="w-6 h-6" />
          </div>
          <div className="space-y-0.5 text-right flex-1">
            <span className="text-[10px] text-slate-400 font-black block">إجمالي النشاطات المُقيدة</span>
            <strong className="text-xl font-mono font-black text-slate-900">
              {logs.length} حدث مخزن
            </strong>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center gap-4">
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600 shrink-0">
            {globalActivationState ? <Unlock className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
          </div>
          <div className="space-y-0.5 text-right flex-1">
            <span className="text-[10px] text-slate-400 font-black block">حالة ترخيص النسخة</span>
            <strong className={`text-xs font-black block ${globalActivationState ? "text-emerald-600" : "text-rose-500"}`}>
              {globalActivationState ? "مُفعل مدى الحياة (asdfghjkl)" : "تحت التجربة (مغلق)"}
            </strong>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex items-center gap-4">
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="space-y-0.5 text-right flex-1">
            <span className="text-[10px] text-slate-400 font-black block">الزمن التجريبي المفتوح</span>
            <strong className="text-xs font-black text-slate-900 block">
              {getRemainingTimeStr()}
            </strong>
          </div>
        </div>

      </div>

      {/* Control panel buttons & quick tools bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
        <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <ShieldAlert className="w-5 h-5 text-amber-500" />
          أدوات التحكم وتصنيع الحالات المعملية (للمشرفين)
        </h3>

        <div className="flex flex-wrap gap-3">
          
          <button
            onClick={handleToggleGlobalActivation}
            className={`px-4.5 py-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 shadow-sm border
              ${globalActivationState 
                ? "bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100" 
                : "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
              }`}
          >
            {globalActivationState ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
            <span>{globalActivationState ? "🔒 إلغاء تنشيط المنصة (فرض حاجز الاشتراك)" : "🔓 تنشيط المنصة فوراً (تخطي حاجز الاشتراك عريضاً)"}</span>
          </button>

          <button
            onClick={() => {
              resetTrial();
              loadLocalData();
            }}
            className="px-4.5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>تصفير وإعادة تشغيل عداد الـ 24 ساعة للجميع</span>
          </button>

          <button
            onClick={() => {
              simulateExpired();
              loadLocalData();
            }}
            className="px-4.5 py-3 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>⚠️ محاكاة انتهاء الصلاحية فوراً للجميع</span>
          </button>

          <button
            onClick={handleInjectDemoLog}
            className="px-4.5 py-3 bg-emerald-950 text-white hover:bg-slate-900 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>حفظ حدث نشاط تجريبي للكود (Incorporate Log)</span>
          </button>

          <button
            onClick={handleClearAllLogs}
            className="px-4.5 py-3 bg-rose-600/10 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 mr-auto"
          >
            <Trash2 className="w-4 h-4" />
            <span>مسح وتصفير كافة سجلات النشاط</span>
          </button>

        </div>
      </div>

      {/* Main Panel layout splits: Logs table vs Registered Users */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LOGS LIST CARD (Detailed View) */}
        <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="space-y-0.5">
              <strong className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-600" />
                سجل النشاط ومراقبة الإجراءات
              </strong>
              <p className="text-[11px] text-slate-400 font-bold">
                تتبع حيا ومباشرا كافة حركات الأعضاء والكلي تصفح ومحاكاة الخلايا والعمل الكيميائي.
              </p>
            </div>
            
            {/* Live refresh */}
            <button
              onClick={loadLocalData}
              className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg text-xs font-black border border-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
              <span>تحديث السجل</span>
            </button>
          </div>

          {/* Filtering input & Search Query controls */}
          <div className="flex flex-col md:flex-row gap-3">
            
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="ابحث بالنص، البريد الإلكتروني أو نوع النشاط..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600 focus:bg-white transition-all text-right font-semibold"
              />
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
            </div>

            <div className="w-full md:w-52">
              <select
                value={selectedFilterAction}
                onChange={(e) => setSelectedFilterAction(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-emerald-600"
              >
                <option value="all">كل الإجراءات والأحداث ({uniqueActions.length})</option>
                {uniqueActions.map((act, id) => (
                  <option key={id} value={act}>{act}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Actual Log Database Grid table */}
          {filteredLogs.length > 0 ? (
            <div className="border border-slate-150 rounded-xl overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse text-xs">
                  
                  <thead>
                    <tr className="bg-slate-900 text-white font-black text-[10.5px]">
                      <th className="p-3 border-b border-slate-800">الكيميائي / المستخدم</th>
                      <th className="p-3 border-b border-slate-800">الإجراء</th>
                      <th className="p-3 border-b border-slate-800">التفاصيل الفنية</th>
                      <th className="p-3 border-b border-slate-800 text-left">التاريخ والوقت</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredLogs.map((log) => {
                      const isAdm = log.email.toLowerCase() === "alisaifaldeen12@gmail.com";
                      return (
                        <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                          
                          <td className="p-3 whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className={`font-mono font-black ${isAdm ? "text-amber-600" : "text-slate-700"}`}>
                                {log.email}
                              </span>
                              {isAdm && (
                                <span className="text-[8.5px] font-black text-amber-500 bg-amber-50 rounded px-1.5 py-0.2 mx-auto mr-0">
                                  مشرف رئيسي
                                </span>
                              )}
                            </div>
                          </td>

                          <td className="p-3 whitespace-nowrap">
                            <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-100 text-emerald-800 font-black rounded-lg text-[10.5px]">
                              {log.action}
                            </span>
                          </td>

                          <td className="p-3 font-semibold text-slate-600 min-w-[200px]">
                            {log.details}
                          </td>

                          <td className="p-3 whitespace-nowrap text-left font-mono font-bold text-slate-400">
                            {formatDate(log.timestamp)}
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>

                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 bg-slate-50 border border-dashed border-slate-200 rounded-xl space-y-2">
              <Search className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-400 font-bold">لا توجد سجلات نشاط تطابق شروط ومحددات البحث!</p>
            </div>
          )}

        </div>

        {/* REGISTERED USERS DIRECTORY ROW CARD */}
        <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
          
          <div className="border-b border-slate-100 pb-3">
            <strong className="text-sm font-black text-slate-900 flex items-center gap-1.5/2">
              <Users className="w-5 h-5 text-emerald-600" />
              دليل الأعضاء المسجلين
            </strong>
            <p className="text-[11px] text-slate-400 font-bold">
              جميع البريد المسجل والدخول الأول والنشط المعجل بالمنصة.
            </p>
          </div>

          <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
            {registeredUsers.length > 0 ? (
              registeredUsers.map((user, uidx) => (
                <div key={uidx} className="p-3 bg-slate-50 border border-slate-200/60 rounded-xl flex items-start gap-2.5">
                  <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div className="space-y-1 text-right flex-1 min-w-0">
                    <strong className="text-xs font-mono font-black text-slate-800 block truncate leading-tight">
                      {user.email}
                    </strong>
                    <div className="flex flex-col gap-0.5 text-[9px] text-slate-400 font-bold">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        أول تسجيل: {new Date(user.firstLogin).toLocaleDateString("ar-SA")}
                      </span>
                      <span className="flex items-center gap-1">
                        <Activity className="w-3 h-3 text-slate-400" />
                        آخر نشاط: {new Date(user.lastActive).toLocaleDateString("ar-SA")} {new Date(user.lastActive).toLocaleTimeString("ar-SA", { hour: "numeric", minute: "2-digit" })}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center text-xs text-slate-400 font-semibold">
                لا يوجد أعضاء تجريبيون نشطون بالدليل بعد.
              </div>
            )}
          </div>

          {/* Quick legal/data persistence guidelines wrapper */}
          <div className="p-3 bg-cyan-50 border border-cyan-100 rounded-xl space-y-1">
            <span className="text-[10px] text-cyan-800 font-black flex items-center gap-1">
              <Info className="w-3.5 h-3.5" />
              ملاحظة الإدارة لقائمة البيانات:
            </span>
            <p className="text-[9.5px] text-cyan-700 leading-normal font-medium">
              يتم حفظ وتحديث بيانات الدخول وسجلات الأعضاء محلياً بخصوصية تامة تحت الحماية القرنية للمتصفحات (Durable Local Database) التزاماً بنقلة الحماية التقنية.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
