import React, { useState, useEffect, useRef } from "react";
import { Send, Bot, User, Sparkles, HelpCircle } from "lucide-react";

interface Message {
  sender: "bot" | "user";
  text: string;
  id: number;
}

export default function KozmetikBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "مرحباً بك في المحاكي البرمجي الكيميائي! أنا المبرمج الآلي لتعليم كيمياء التجميل بهيئة المهندسين الكيميائيين بالبصرة.\n\nأعمل بذكاء محلي كلياً ومستقل عن أي نموذج خارجي. اضغط على أحد المحاور السريعة أدناه، أو اكتب استفسارك بخصوص الصياغات أو نسب الإضافات وسأجيبك فوراً! ⚗️",
      id: Date.now()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const quickQuestions = [
    { label: "مخاطر خلط الزيوت الحارة", q: "ما هي مخاطر الدمج بين الزيوت الحارة كالثوم مع البصل؟" },
    { label: "قانون حساب HLB الفني", q: "كيف أحسب رقم HLB لمزيج وكيف أفرق بين O/W و W/O؟" },
    { label: "الساليسيليك وحب الشباب", q: "كم نسبة إضافة حمض الساليسيليك وما تحذير حبات الالتهاب؟" },
    { label: "تداخل الكاربابول والديكوارت", q: "لماذا يتكتل الشامبو عند خلط الكاربابول مع الديكوارت؟" },
    { label: "نسب المواد الحافظة الآمنة", q: "ما هي المواد الحافظة المسموحة ونسب إضافتها القياسية؟" },
    { label: "صيغة قاعدة الكريم الأساسية", q: "أعطني صيغة قاعدة الكريم الأساسية وطريقة تحضيرها؟" }
  ];

  const getRuleBasedResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes("زيت") || q.includes("زيوت") || q.includes("حار") || q.includes("بارد") || q.includes("خلط الزيوت") || q.includes("دمج")) {
      return `🔬 <strong>بروتوكول علم الزيوت الكوزميتيكي المبرمج:</strong>\n\n
1. <strong>🚫 تحذير الزيوت الحارة:</strong> يُمنع منعاً باتاً لدمج الزيوت الحارة معاً (كالثوم والبصل والزيتون والسدر)؛ خلطها معاً يتسبب بحروق ميكروية والتهاب بصيلات الفروة وتدمر الخلايا الحية مسبباً تساقطاً حاداً. يجب تمديد أي زيت حار بزيوت باردة (كالسمسم، اللوز الحلو، أو الجوجوبا) بما لا يقل عن 70% زيت بارد.\n\n
2. <strong>🚫 تحذير اللزوجة:</strong> تجنب خلط الزيوت اللزجة بمفردها (كالخروع وجل الصبار) لأنها تسد الأدمة وتمنع تنفس الشعرة مما يربي قشرة دهنية خانقة. تُمدد دائمًا بزيت بذور خفيف لزيادة السيولة.\n\n
3. <strong>الزيوت الجافة والترطيب:</strong> الزيوت الجافة (جوز الهند والزيتون الفاسد) تسحب مياه الجلد لسرعة تطايرها. اكسر جفافها بزيوت مرطبة غنية بأوميجا (الأرغان والأفوكادو).`;
    }

    if (q.includes("hlb") || q.includes("مستحلب") || q.includes("غريفين") || q.includes("سبان") || q.includes("توين")) {
      return `🧮 <strong>منهجية معيار غريفين لـ HLB (موازنة استقرار الأطوار):</strong>\n\n
• يُعنى مقياس <strong>HLB</strong> ببيان متانة روابط تماسك الطورين المائي والزيتي. يتدرج المقياس من 1 لغاية 20.\n
• <strong>المستحلبات (HLB < 7):</strong> كارهة للماء محبة للدهون بشكل وافر (Lipophilic) مثل <strong>Span 80 (HLB 4.3)</strong> و <strong>GMS (HLB 3.8)</strong>، وتصلح لصياغة المراهم المقاومة للماء وكريمات الأساس الثقيلة (Water-in-Oil - W/O).\n
• <strong>المستحلبات (HLB > 8 لغاية 16):</strong> محبة للمياه بشكل مرتفع (Hydrophilic) مثل <strong>Tween 80 (HLB 15)</strong> و <strong>Tween 20 (HLB 16.7)</strong> واللانيت او، وتصلح لصياغة اللوشن اليومي الخفيف والأقنعة سهلة الشطف (Oil-in-Water - O/W).`;
    }

    if (q.includes("حب الشباب") || q.includes("التهاب") || q.includes("بثور") || q.includes("ساليسيليك") || q.includes("حب") || q.includes("ندب")) {
      return `🩺 <strong>توجيه الهيئة بخصوص حب الشباب والساليسيليك:</strong>\n\n
• <strong>حمض الساليسيليك (BHA):</strong> مادة مذيبة للطبقات المتقرنة قابلة للذوبان بالطور الشحمي، وتضاف بنسبة <strong>0.5% لغاية 2% كحد أقصى</strong> لتنظيف المسام ومعالجة البثور البسيطة.\n\n
• <strong>🚨 تحذير حب الشباب الالتهابي النازّ:</strong> إذا كانت الحبات حمراء مشتعلة وبها قيء وصديد، هذه تعد حالة مرضية حادة <strong style="color:#ef4444">ويحظر كلياً</strong> معاملتها بتركيبات كوزمتيك شخصية. يجب إحالة المريض عاجلاً لطبيب الجلدية لعدم إتلاف جدران الأدمة وتكوين ندب مشوهة مستحيلة العلاج.`;
    }

    if (q.includes("كاربابول") || q.includes("ديكوارت") || q.includes("تكتل") || q.includes("تخلط") || q.includes("شحنة") || q.includes("كاتيوني") || q.includes("سالب")) {
      return `🚨 <strong>قاعدة الهابطين لتعادل الشحنات الكيميائية التجميلية:</strong>\n\n
• مادة <strong>الديكوارت (كلوريد السيتريمونيوم)</strong> هي عامل منعم ومضاد تطاير كوزمتيكي ذو شحنة كهربائية <strong>موجبة (Cationic)</strong> تجعله يلتصق بألياف الشعر.\n
• مادة <strong>الكاربابول 940</strong> ومثخنات صمغ الزانتان وصمغ السليلوز هي بوليمرات غروية ذات شحنة كيميائية <strong>سالبة (Anionic)</strong>.\n\n
• <strong>النتيجة الكارثية للدمج:</strong> تعادل كهروستاتيكي يلغي تغلغل الطرفين فوراً، ويؤدي لنشوء كتل هلامية متخثرة ورواسب بيضاء عازلة وهبوط في لزوجة المستحضر ومظهره. يحظر دمج الكاتيونات مع الكاربابول تماماً!`;
    }

    if (q.includes("كريم") || q.includes("لوشن") || q.includes("قاعدة للكريم") || q.includes("cream")) {
      return `🧴 <strong>صيغة قاعدة الكريم الأساسية (O/W Emulsion) بنظام 100 غ:</strong>\n\n
• <strong>طاولة الطور الزيتي:</strong> فازلين (5 غ) + زيت مغذّ بارد (5 غ) + لانيت او كشمع مساعد (6 غ).\n
• <strong>طاولة الطور المائي:</strong> ماء مقطر (78 غ) + SLS بودرة تكسابون كعامل استحلاب (1 غ) + غليسرين مرطّب (5 غ).\n
• <strong>المحافظة ضد الفطريات:</strong> بوتاسيوم سوربات (0.2 غ).\n\n
• <strong>توجيه طريقة التحضير:</strong> نسخن الحوض الزيتي وحوض المياه منفصلين غاية 75 مئوية، ثم نصب حوض الزيوت تدريجياً داخل حوض المياه تحت الخفق الدوار فائق السرعة، ونضيف مضاد الفطريات بعد هبوط الحرارة لغاية 35 مئوية لضمان عدم تفككه.`;
    }

    if (q.includes("شامبو") || q.includes("رغوة") || q.includes("تكسابون") || q.includes("ملح")) {
      return `💇 <strong>صياغة الشامبوات الرغوية الاحترافية بالبصرة:</strong>\n\n
• يُبنى قوام الشامبو التجميلي على التكسابون (SLS/SLES رغوي قوي وسالب الشحنة) للامتزاج بدسم الفروة وتنظيفها.\n
• يُضاف الكوكو بيتائين (Amphoteric) كماده تلطيف ملحية لتثبيت الرغوة وتخفيف تخريش العين ومناسب لصياغة منتجات الأطفال.\n
• يُضبط اللزوجة وقوام الشامبو بإضافة <strong>ملح طعام كيميائي ناصع في النهاية</strong> بمعدل لا يزيد عن 1.5% إلى 3% بالتحريك الكيميائي البطيء لحل تكتل سلاسل السطح دون تخريب البلمرة.`;
    }

    if (q.includes("حافظة") || q.includes("برمتول") || q.includes("فينوكسي") || q.includes("فينونيب") || q.includes("ميكروب") || q.includes("عفن")) {
      return `🦠 <strong>بروتوكول مقاومة العفن وضوابط المواد الحافظة:</strong>\n\n
• المياه الركيزة بالمنتجات التجميلية هي المأتم الأول لنشوء المستعمرات الفطرية والبكتيرية. لذلك يجب دمج مواد حافظة ذائبة بالطور المائي لردع التخمير.\n
• <strong>فينوكسي ايتانول (Phenoxyethanol):</strong> مادة ذائبة بالماء فعالة للغاية، وتضاف بنسبة <strong>1% كحد أقصى بالوزن</strong> لمنع عينات التزنخ.\n
• <strong>برمتول (Bronopol):</strong> مادة مقاومة للبكتيريا تضاف بنسبة <strong>0.1% لغاية 0.2%</strong>.\n
• <strong>فيتامين E:</strong> هو مانع أكسدة لمنع تزنخ الزيوت الدهنية، لكنه ليس حافز ردع للبكتيريا في المياه بمفرده.`;
    }

    if (q.includes("تبييض") || q.includes("بشرة") || q.includes("تفتيح") || q.includes("اربوتين") || q.includes("نياسيناميد") || q.includes("كولاجين")) {
      return `✨ <strong>مركبات تفتيح البشرة وتجديد النعومة كيميائياً:</strong>\n\n
• <strong>ألفا أربوتين (Alpha-Arbutin):</strong> مستخلص تجميلي ثوري ممتاز للتغلغل يعالج الكلف والنمش السطحي يضاف لغاية <strong>2%</strong>.\n
• <strong>النياسيناميد (Vitamin B3):</strong> مهدئ فذ يوازن دهون البشرة ويضيف تصفية للمسام يضاف غاية <strong>4%</strong>.\n
• <strong>فيتامين C (Ascorbic Acid):</strong> ثابت بالماء يفتح البقع ويحفز بناء كولاجين الأدمة يُضاف غاية <strong>5%</strong> بشرط تثبيت الـ pH معتدلاً منعاً لأكسدته السريعة بالضوء.`;
    }

    if (q.includes("سلامة") || q.includes("gmp") || q.includes("iso") || q.includes("المعايير")) {
      return `📐 <strong>دليل السلامة ونقاء المعايير التجميلية بالهيئة:</strong>\n\n
1. اخضع مياه التحضير لفلترة التقطير الثنائي الكربوني لمنع شوائب الكلور والكالسيوم.\n
2. التزم بضوابط الـ pH للبشرة بين <strong>4.5 لغاية 5.5</strong> في الكريمات الموضعية والمستحلبات تلافياً لتفتت واجهة الجلد الواقية.\n
3. المعيار العالمي الكلي للإنتاج هو <strong>ISO 22716 (Cosmetics GMP)</strong> الذي يفرض تعقيقاً مستقراً للأوعية وخلوها ومطابقتها للمواصفة.`;
    }

    return `🔬 <strong>أهلاً بك زميلي المهندس الكيميائي بالبصرة.</strong>\n\n
لم أعثر محلياً على إجابة تطابق كلمة البحث الحالية [${query}] بدقة في خزانة المعارف المبرمجة.\n\n
ولكن يسرني الإجابة عن أي استفسار يخص:\n
• <strong>علم خلط الزيوت وتداخلها</strong> (حار، بارد، لزج)\n
• <strong>مقياس HLB واستقرار المستحلبات</strong>\n
• <strong>تكتل الكاربابول والديكوارت الكاتيوني</strong>\n
• <strong>صيغة قاعدة الكريم الأساسية</strong> والـ pH وموانع حب الشباب\n
• <strong>نسب المواد الحافظة المسموحة</strong> ومصنف الشامبوات.\n\n
أو تفضل بالضغط على أحد الأسئلة المبرمجة السريعة بالأسفل للإجابة الفورية! ⚗️`;
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      sender: "user",
      text,
      id: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");

    // Simulate milliseconds of computation to return rule response
    setTimeout(() => {
      const respText = getRuleBasedResponse(text);
      const botMsg: Message = {
        sender: "bot",
        text: respText,
        id: Date.now() + 1
      };
      setMessages(prev => [...prev, botMsg]);
    }, 400);
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800 max-w-4xl mx-auto">
      
      <div className="mb-2">
        <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 flex items-center gap-2">
          🤖 المبرمج الآلي لتوجيه صياغة ومعارف علوم التجميل الكيميائية
        </h3>
        <p className="text-[11px] text-zinc-450 font-bold pr-4 mt-1">يتحرك هذا البوت بذكاء كيميائي برمجي محلي ومغلق كلياً (يعمل 100% دون إنترنت ودون حاجة لـ AI)</p>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm flex flex-col h-[65vh]">
        
        {/* Chat box container scroll */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
          {messages.map((m) => {
            const isBot = m.sender === "bot";
            return (
              <div 
                key={m.id} 
                className={`flex gap-3 max-w-[85%] ${isBot ? "" : "mr-auto flex-row-reverse"}`}
              >
                {/* Avatar icon display */}
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-3xs
                  ${isBot ? "bg-slate-900 text-amber-400" : "bg-emerald-600 text-white"}
                `}>
                  {isBot ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>

                <div 
                  className={`
                    p-4 rounded-2xl text-[12.5px] leading-relaxed shadow-3xs text-right whitespace-pre-line select-text
                    ${isBot 
                      ? "bg-white border border-slate-100 text-slate-800 rounded-tr-xs" 
                      : "bg-emerald-600 text-white rounded-tl-xs font-semibold"
                    }
                  `}
                  dangerouslySetInnerHTML={{ __html: m.text }}
                />
              </div>
            );
          })}
          <div ref={chatEndRef} />
        </div>

        {/* Input box bottom */}
        <div className="p-4 border-t border-slate-100 bg-white flex gap-3">
          <input 
            type="text"
            placeholder="اكتب استفسارك الكيميائي هنا (مثلاً: ما هي صيغة الكريم، كيف أخلط الزيوت، إلخ)..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage(inputText);
            }}
            className="flex-1 px-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl text-xs font-semibold text-slate-800 outline-none transition-colors"
          />
          <button
            onClick={() => handleSendMessage(inputText)}
            className="p-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md cursor-pointer transition-transform duration-100 active:scale-95 shrink-0"
            aria-label="Send Message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Suggested quick answers deck */}
      <div className="space-y-2">
        <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5 text-zinc-400" />
          مفاتيح الاستفسارات السريعة (انقر للسؤال الفوري):
        </span>
        <div className="flex flex-wrap gap-2.5">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q.q)}
              className="px-4 py-2.5 bg-white hover:bg-emerald-50/30 border border-slate-100 hover:border-emerald-250 text-xs font-semibold text-slate-800 rounded-xl cursor-pointer shadow-3xs transition-all active:scale-97 select-none"
            >
              {q.label}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
