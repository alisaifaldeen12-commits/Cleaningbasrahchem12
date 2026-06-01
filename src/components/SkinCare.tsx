import React, { useState } from "react";
import { FORMULAS_DATA } from "../data";
import { 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  ShieldAlert, 
  Activity, 
  HelpCircle,
  FlaskConical,
  CornerDownLeft,
  Check,
  TrendingUp,
  Sliders,
  BookOpen,
  Award,
  ShieldCheck,
  FileText,
  Info
} from "lucide-react";

export default function SkinCare() {
  const [activeTab, setActiveTab] = useState<"formulas" | "gmp" | "ph" | "faq">("formulas");
  
  // States for Regulatory / GMP Section
  const [openSection, setOpenSection] = useState<string | null>("layers");
  const [hoveredRadarAxis, setHoveredRadarAxis] = useState<number | null>(null);

  // States for pH Control Section
  const [testPh, setTestPh] = useState<number>(5.2);
  const [phTargetProduct, setPhTargetProduct] = useState<"cream" | "gel" | "wash" | "toner">("cream");

  // States for Analytics Comparison Section
  const [selectedChartKey, setSelectedChartKey] = useState<"hydration" | "oil" | "gentle">("hydration");

  // States for Formulas Selection Tab
  const [selectedFormula, setSelectedFormula] = useState<string>("dryCream_pdf");

  // Original Formulas list from the datastore + new PDF formulas
  const skincarePdfFormulas = [
    { 
      id: "dryCream_pdf", 
      name: "🍦 كريم للبشرة الجافة (صيغة دليل 2026)",
      desc: "تركيبة غنية بالمرطبات والمواد الحاجبة لتوفير ترطيب عميق وإعادة بناء الحاجز الدهني المتضرر.",
      items: [
        { name: "ماء منزوع الأيونات (الطور المائي)", amount: "65.0 - 70.0 %" },
        { name: "زيوت نباتية وزبدات (لوز حلو، جوجوبا، زبدة الشيا)", amount: "8.0 - 12.0 %" },
        { name: "حمض الشمع (Stearic Acid - حمض دهني مغمور)", amount: "3.0 - 4.0 %" },
        { name: "سيتيريل الكحول (Cetearyl Alcohol - عامل دمج)", amount: "2.0 - 3.0 %" },
        { name: "جليسرين نقي (Glycerin - جاذب رطوبة)", amount: "4.0 - 5.0 %" },
        { name: "فيتامين E (مضاد أكسدة للزيوت)", amount: "0.5 %" },
        { name: "مواد حافظة مستقرة تجميلياً (Phenoxyethanol)", amount: "0.8 %" }
      ],
      steps: [
        "تسخين الطور المائي (الماء والجليسرين) والطور الزيتي (الزيوت، الزبدات، حمض الشمع، سيتيريل الكحول) منفصلين كلياً حتى درجة حرارة تتراوح بين 70-75 درجة مئوية.",
        "إضافة الطور الزيتي ببطء شديد إلى الطور المائي مع إبقاء الخلط الميكانيكي المستمر بمعدل سرعة متجانس لحدوث عملية المستحلب التجميلي المتراوح.",
        "بدء التبريد التدريجي التلقائي مع استمرار التحريك الخفيف لمنع تكتل أو فصل المستحلب.",
        "عند وصول درجة حرارة المستحلب إلى 40-45 درجة مئوية، نقوم بإضافة المواد الحساسة للحرارة مثل الطور الحافظ (Phenoxyethanol) وفيتامين E المعزز.",
        "ضبط درجة الحموضة (pH) النهائية لتتطابق مع مدى 4.5 - 5.5، ثم التعبئة المعملية في عبوات مسبقة التعقيم كلياً."
      ]
    },
    { 
      id: "oilyCream_pdf", 
      name: "🧴 كريم خفيف للبشرة العادية/الدهنية",
      desc: "كريم خفيف الوزن (زيت في ماء O/W)، سريع الامتصاص، ولا يتسبب في كبت المسام أو زيادة اللمعان.",
      items: [
        { name: "ماء منزوع الأيونات مع خلاصة الألوفيرا", amount: "70.0 - 80.0 %" },
        { name: "زيوت خفيفة نافذة (سيروم الجوجوبا، السكوالان الخفيف)", amount: "5.0 - 10.0 %" },
        { name: "مستحلبات لطيفة غير أيونية (Glyceryl Stearate & Lanette O)", amount: "3.0 - 5.0 %" },
        { name: "مواد حافظة تجميلية آمنة", amount: "0.5 - 1.0 %" },
        { name: "مواد معززة مغذية (حمض الهيالورونيك، ببتيدات تجميلية)", amount: "5.0 - 10.0 %" }
      ],
      steps: [
        "سخن الطور المائي والزيتي بشكل منفصل إلى 70 درجة مئوية لضمان انصهار المستحلبات تماماً.",
        "اسكب طور الزيت الساخن لداخل طور الماء المعقم مع التحريك الروتيني الكفء لمنع نشوء فقاعات هواء.",
        "برّد المستحضر تدريجياً لغاية درجة حرارة 40 مئوية لتبدأ بإضافة المكونات النشطة من فيتامينات أو ببتيدات ومواد حافظة.",
        "قم بقياس ومعايرة الـ pH ليكون في حدود 4.5 إلى 5.5 ليتلاءم وصحة الحاجز القرني للبشرة.",
        "عقّم حاويات التخزين واملأها بعناية."
      ]
    },
    { 
      id: "oilyGel_pdf", 
      name: "🧪 جل مرطب للبشرة الدهنية (دليل 2026)",
      desc: "جل هلامي مائي خالي من الزيوت، فائق الترطيب والامتصاص بدون تلميع أو تفعيل إفرازات الزهم.",
      items: [
        { name: "ماء منزوع الأيونات ومعقم كلياً", amount: "85.0 - 88.0 %" },
        { name: "كربومير 940 (Carbomer 940 - عامل التبلور)", amount: "0.5 - 0.8 %" },
        { name: "جليسرين تجميلي نقي (Humectant)", amount: "3.0 - 5.0 %" },
        { name: "ثلاثي إيثانول أمين (TEA - عامل تعديل ومعادلة)", amount: "0.3 - 0.5 %" },
        { name: "فيتامين B5 (D-Panthenol - نضارة البشرة)", amount: "1.0 %" },
        { name: "مادة حافظة تجميلية مضادة للفطريات", amount: "0.8 %" }
      ],
      steps: [
        "قم بتشتيت ونشر بودرة الكربومير 940 فوق الطور المائي البارد برفق شديد.",
        "اترك الكربومير لعدة ساعات (ويفضل ليلة كاملة) ليتشبع تماماً ويرطب بدون تكتلات.",
        "أضف الجليسرين وفيتامين B5 المذاب ثم امزج برفق شديد.",
        "أضف التراي إيثانول أمين (TEA) قطرة تلو الأخرى ببطء شديد مع تحريك دائري مستمر في اتجاه واحد، ستلاحظ تحول المزيج فوراً لهلام متماسك شفاف فخم.",
        "افحص pH وتأكد منه بين 4.5 - 6.0، ثم يضاف الطور الحافظ النهائي."
      ]
    },
    { 
      id: "faceWash_pdf", 
      name: "🫧 غسول وجه لطيف ومطهر معتدل",
      desc: "تركيبة غسول رغوي رقيق خالي من السلفات القاسية للحفاظ على توازن رطوبة خلايا الوجه.",
      items: [
        { name: "ماء منزوع الأيونات معقم", amount: "75.0 - 80.0 %" },
        { name: "كوكاميدو بروبيل بيتائين (Cocamidopropyl Betaine - رغوة لطيفة)", amount: "8.0 - 10.0 %" },
        { name: "صوديوم لوريث سلفات (SLES - عامل تنظيف معتدل)", amount: "4.0 - 6.0 %" },
        { name: "جليسرين تجميلي ناعم ورطب", amount: "3.0 %" },
        { name: "مادة حافظة كوزمتك (جاكارد)", amount: "0.8 %" },
        { name: "عطور زيتية خالية من مسببات الحساسية الموصفة", amount: "0.3 %" }
      ],
      steps: [
        "امزج الماء المقطر مع الجليسرين تحت درجة حرارة الغرفة العادية.",
        "أضف منشطات السطح (البيتائين و SLES) ببطء شديد وحذر مع تحريك هادئ للغاية لتجنب نشوء رغوة مفرطة أثناء التصنيع.",
        "أضف المعززات الحامية واللون أو العطر المائي والمادة الحافظة بعد تمام التجانس.",
        "اضبط الحموضة لتقع في المدى الدقيق 4.5 - 6.5 لضمان توازن الجلد وعدم جفافه.",
        "يترك المستحضر ليهدأ تماماً لعدة ساعات قبل التعبئة النهائية للتخلص من أي فقاعات هواء حرة."
      ]
    },
    { 
      id: "toner_pdf", 
      name: "🌸 تونر مرطب ومغذي من دليل البصرة",
      desc: "سائل مرطب متكامل خالٍ من الكحول مخصص لإغلاق المسام وإعادة موازنة المعادل الطبيعي للجلد.",
      items: [
        { name: "ماء مقطر نقي / ماء الورد الطبيعي (Hydrosol)", amount: "85.0 - 90.0 %" },
        { name: "جل الصبار الطبيعي المكثف (Aloe Vera Gel)", amount: "5.0 - 8.0 %" },
        { name: "جليسرين تجميلي مرطب", amount: "2.0 - 3.0 %" },
        { name: "فيتامين E (لتحفيز رطوبة مسام الجلد)", amount: "0.5 %" },
        { name: "مواد حافظة آمنة (كوزموسيل)", amount: "0.8 %" },
        { name: "عطر مائي طبيعي خفيف رقيق", amount: "0.2 %" }
      ],
      steps: [
        "اخلط قاعدة المياه المقطرة وماء الورد مع جليسرين الأدمة بدقة متكاملة.",
        "أضف جل الصبار المصفى تماماً وحركه تدريجياً ليتجانس الوسط السائل.",
        "أضف فيتامين E مع التحريك السريع لتشتيته كودياً.",
        "أضف الطور الحافظ الآمن والعطور المتبقية مع فحص pH الحاسم ليقع بين 4.0 - 5.5 ليتناسب مع تجديد موازن البشرة.",
        "صفِّ المحلول بواسطة فلتر دقيق ناعم لضمان خلوه تماماً من الرواسب قبل تعبئته في زجاجات الرش الفخمة."
      ]
    }
  ];

  // Radar Chart Axis Labels & Coordinates Setup
  // Center is at 150, 150. Radius maximum is 100 pixels.
  // 360 deg divided by 6 points = 60 deg angles.
  const radarAxes = [
    { name: "النظافة والتعقيم", desc: "أهمية تطهير الآلات والتعقيم الكامل للمياه للحد من الفطريات والعفن.", importance: 5.0, challenge: 1.2, x: 150, y: 55, textX: 150, textY: 35 },
    { name: "جودة المكونات", desc: "استعمال مكونات معتمدة ومطابقة لشهادات التحليل المعملية (COA).", importance: 4.8, challenge: 1.5, x: 236, y: 104, textX: 250, textY: 95 },
    { name: "ضبط الـ pH", desc: "معايرة الـ pH ليتوافق بدقة مع درع البشرة الطبيعي لسلامتها.", importance: 4.6, challenge: 1.5, x: 233, y: 188, textX: 245, textY: 205 },
    { name: "التوثيق والسجلات", desc: "حفظ ومتابعة تركيبات الأطوار ودفعات الإنتاج لضمان الجودة.", importance: 4.2, challenge: 1.0, x: 150, y: 226, textX: 150, textY: 247 },
    { name: "اختبار الثبات", desc: "فحص متانة وجودة الصياغة تحت درجات الحرارة والرطوبة المختلفة.", importance: 4.7, challenge: 2.0, x: 67, y: 188, textX: 55, textY: 205 },
    { name: "الامتثال التنظيمي", desc: "الالتزام بقوانين MoCRA و FDA ومعايير السلامة التجميلية العالمية.", importance: 4.5, challenge: 1.8, x: 70, y: 104, textX: 50, textY: 95 }
  ];

  // Helper calculation for plotting polygon points inside interactive Radar
  const getRadarPoint = (index: number, value: number, maxVal: number = 5.0) => {
    // 6 indices starting at Index 0 (Top, which is 270 deg or -90 deg of radial systems)
    const angle = (index * 60 - 90) * (Math.PI / 180);
    const radius = (value / maxVal) * 90; // maximum 90 pixels out of 150 center boundary
    const x = 150 + radius * Math.cos(angle);
    const y = 150 + radius * Math.sin(angle);
    return { x, y };
  };

  // Construct polygons coordinates string
  const importancePointsStr = radarAxes.map((ax, i) => {
    const pt = getRadarPoint(i, ax.importance);
    return `${pt.x},${pt.y}`;
  }).join(" ");

  const challengePointsStr = radarAxes.map((ax, i) => {
    const pt = getRadarPoint(i, ax.challenge);
    return `${pt.x},${pt.y}`;
  }).join(" ");

  // Comparative data modeled on Page 12 chart
  const comparativeMetrics = {
    hydration: {
      title: "💧 نسبة الترطيب وحفظ المياه في طبقات الجلد",
      desc: "مؤشر يعكس مدى احتفاظ المستحضر بمستويات الرطوبة داخل الخلايا ومنع تلاشيها الجلدي موضعياً.",
      items: [
        { label: "كريمات البشرة الجافة", val: 9, color: "bg-emerald-600" },
        { label: "كريمات البشرة الدهنية", val: 4, color: "bg-teal-500" },
        { label: "جل البشرة الدهنية المائي", val: 6, color: "bg-blue-500" },
        { label: "غسول البشرة الحساسة", val: 5, color: "bg-amber-500" },
        { label: "تونر موازن حموضة البشرة", val: 7, color: "bg-indigo-500" }
      ]
    },
    oil: {
      title: "🧪 نسبة التحكم بالدهون وإفراز الزهم",
      desc: "مؤشر يبين كفاءة المستحضر في ضبط لمعان البشرة الدهنية وامتصاص الإفرازات الشحمية العارمة.",
      items: [
        { label: "كريمات البشرة الجافة", val: 2, color: "bg-emerald-600" },
        { label: "كريمات البشرة الدهنية", val: 8, color: "bg-teal-500" },
        { label: "جل البشرة الدهنية المائي", val: 9, color: "bg-blue-500" },
        { label: "غسول البشرة الحساسة", val: 3, color: "bg-amber-500" },
        { label: "تونر موازن حموضة البشرة", val: 5, color: "bg-indigo-500" }
      ]
    },
    gentle: {
      title: "🛡️ نسبة اللطافة ومقاومة تهيج وتحسس الأدمة",
      desc: "مقياس درجة الأمان ومقاومة الاحمرار، حيث كلما زادت النسبة قلّت احتمالية التحسس والتخرش المعملي للجلد.",
      items: [
        { label: "كريمات البشرة الجافة", val: 8, color: "bg-emerald-600" },
        { label: "كريمات البشرة الدهنية", val: 6, color: "bg-teal-500" },
        { label: "جل البشرة الدهنية المائي", val: 7, color: "bg-blue-500" },
        { label: "غسول البشرة الحساسة", val: 10, color: "bg-amber-500" },
        { label: "تونر موازن حموضة البشرة", val: 8, color: "bg-indigo-500" }
      ]
    }
  };

  // pH advice logic
  const getPhVerdict = () => {
    const p = phTargetProduct;
    const ph = testPh;
    let min = 4.5, max = 5.5, label = "";

    if (p === "cream") { min = 4.5; max = 5.5; label = "الكريمات"; }
    else if (p === "gel") { min = 4.5; max = 6.0; label = "الجل الهلامي"; }
    else if (p === "wash") { min = 4.5; max = 6.5; label = "الغسول والمطهرات السطحية"; }
    else if (p === "toner") { min = 4.0; max = 5.5; label = "التونر الموازن"; }

    if (ph >= min && ph <= max) {
      return {
        status: "safe",
        title: `مثالي متوازن وآمن لـ ${label} ✅`,
        desc: `درجة الحموضة الحالية (${ph}) تقع تماماً ضمن نطاق الاستقرار الكيميائي المستهدف لـ ${label} (${min} - ${max}). هذا يضمن حماية درع الجلد الطبيعي وعدم إتلاف أو فصل المركب.`
      };
    } else if (ph < min) {
      return {
        status: "acidic",
        title: "حمضي جداً وغير متطابق ⚠️ (تنبيه تخرش جلدي)",
        desc: `درجة الحموضة الحالية (${ph}) منخفضة جداً عن المدد السليم لـ ${label} (${min} - ${max}). سيتسبب هذا بتهيج البشرة والقرص الميكروي. المعالجة المعملية: أضف بضع قطرات من ثلاثي إيثانول أمين (TEA) الخفيف أو محلول مخفف جداً من هيدروكسيد الصوديوم ببطء شديد لإجراء المعادلة والرفع الحذر.`
      };
    } else {
      return {
        status: "alkaline",
        title: "قلوي مرتفع وغير ملائم ⚠️ (تنبيه جفاف وتلف)",
        desc: `الحموضة مرتفعة كوزمتيكلياً عن توازن ${label} المعتاد (${min} - ${max}). هذا المدى يعري واجهة الجلد الدهنية الحامية ويدعم استيطان الميكروبات. المعالجة المعملية: قم بإضافة ميكرو غرامات من حمض الليمون (Citric Acid) المخفف بنسبة 20% ببطء شديد مع حركة خلط مستمرة لخفضه للمستهدف الصالح.`
      };
    }
  };

  const phVerdict = getPhVerdict();

  const handleSetTargetPh = (p: typeof phTargetProduct) => {
    setPhTargetProduct(p);
    // Auto-adjust dummy testing slider value to showcase a default safe range
    if (p === "cream") setTestPh(5.0);
    else if (p === "gel") setTestPh(5.2);
    else if (p === "wash") setTestPh(5.5);
    else if (p === "toner") setTestPh(4.8);
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      {/* Title Header area */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl -ml-16 -mb-16"></div>
        
        <div className="relative z-10 space-y-3 text-right">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-lg text-xs font-black">
            <Award className="w-4 h-4 animate-pulse" />
            <span>إصدار مايو 2026 - الهيئة العامة بالبصرة</span>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-black tracking-tight leading-normal text-white">
            دليل التصنيع الاحترافي لمستحضرات العناية بالبشرة
          </h1>
          
          <p className="text-xs md:text-sm text-zinc-300 font-semibold max-w-3xl leading-relaxed">
            دليل علمي مرجعي شامل وبمواصفات تجميلية معملية عالمية لتركيب وتصنيع الكريمات والأطوار والجل التجميلي والغسول والتونر لمهندسي البصرة والكادر الكيميائي.
          </p>
        </div>
      </div>

      {/* Tabs navigation menu wrapper */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-xl relative z-10">
        <button
          onClick={() => setActiveTab("formulas")}
          className={`flex-1 py-3 px-4 rounded-lg text-xs font-black transition-all cursor-pointer text-center flex items-center justify-center gap-1.5
            ${activeTab === "formulas" 
              ? "bg-white text-emerald-950 shadow-sm font-black border-b-2 border-emerald-600" 
              : "text-slate-600 hover:text-slate-900"
            }`}
        >
          <FlaskConical className="w-4 h-4 text-emerald-600" />
          <span>تركيبات وصيغ العمل الفنية</span>
        </button>

        <button
          onClick={() => setActiveTab("gmp")}
          className={`flex-1 py-3 px-4 rounded-lg text-xs font-black transition-all cursor-pointer text-center flex items-center justify-center gap-1.5
            ${activeTab === "gmp" 
              ? "bg-white text-emerald-950 shadow-sm font-black border-b-2 border-emerald-600" 
              : "text-slate-600 hover:text-slate-900"
            }`}
        >
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <span>التوجيهات التنظيمية والـ GMP</span>
        </button>

        <button
          onClick={() => setActiveTab("ph")}
          className={`flex-1 py-3 px-4 rounded-lg text-xs font-black transition-all cursor-pointer text-center flex items-center justify-center gap-1.5
            ${activeTab === "ph" 
              ? "bg-white text-emerald-950 shadow-sm font-black border-b-2 border-emerald-600" 
              : "text-slate-600 hover:text-slate-900"
            }`}
        >
          <Sliders className="w-4 h-4 text-emerald-600" />
          <span>موازنة الـ pH والخصائص</span>
        </button>

        <button
          onClick={() => setActiveTab("faq")}
          className={`flex-1 py-3 px-4 rounded-lg text-xs font-black transition-all cursor-pointer text-center flex items-center justify-center gap-1.5
            ${activeTab === "faq" 
              ? "bg-white text-emerald-950 shadow-sm font-black border-b-2 border-emerald-600" 
              : "text-slate-600 hover:text-slate-900"
            }`}
        >
          <HelpCircle className="w-4 h-4 text-emerald-600" />
          <span>الأسئلة الشائعة والمراجع</span>
        </button>
      </div>


      {/* TAB 1: FORMULAS AND MEASURABLE CHEMISTRY RECIPES */}
      {activeTab === "formulas" && (
        <div className="space-y-6 animate-scale-up">
          
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 mb-3.5 border-b border-slate-100 pb-2.5">
              <Sparkles className="w-5 h-5 text-amber-500" />
              التركيبات المهنية ونسب المكونات المعتمدة (لكل 100 جرام)
            </h3>
            <p className="text-xs text-slate-500 font-semibold mb-4 leading-relaxed">
              اختر صيغة كيميائية معيارية لقراءة الأطوار، النِسَب المئوية المصاغة، والخطوات التصنيعية الموصى بها في معامل الهيئة العامة للمهندسين الكيميائيين بمحافظة البصرة.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* PDF Formulas list selectors */}
              <div className="lg:col-span-4 flex flex-col gap-2.5 bg-slate-950 p-4 rounded-2xl">
                <span className="text-[10px] text-zinc-500 font-black block border-b border-zinc-800 pb-1.5">أدلة التركيب العينية المتبعة:</span>
                {skincarePdfFormulas.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFormula(f.id)}
                    className={`w-full text-right py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer relative flex flex-col gap-1
                      ${selectedFormula === f.id 
                        ? "bg-emerald-600 text-white shadow-md border-r-4 border-amber-500" 
                        : "hover:bg-slate-900 text-zinc-300"
                      }`}
                  >
                    <span>{f.name}</span>
                  </button>
                ))}
                
                {/* original formulas binder */}
                <span className="text-[10px] text-zinc-500 font-black block border-b border-zinc-800 pb-1.5 mt-2">الوصفات الكلاسيكية الرديفة:</span>
                <button
                  onClick={() => setSelectedFormula("creamBase")}
                  className={`w-full text-right py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer
                    ${selectedFormula === "creamBase" ? "bg-emerald-600 text-white shadow-md border-r-4 border-amber-500" : "hover:bg-slate-900 text-zinc-300"}`}
                >
                  قاعدة الكريم الكلاسيكية O/W
                </button>
                <button
                  onClick={() => setSelectedFormula("gelPore")}
                  className={`w-full text-right py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer
                    ${selectedFormula === "gelPore" ? "bg-emerald-600 text-white shadow-md border-r-4 border-amber-500" : "hover:bg-slate-900 text-zinc-300"}`}
                >
                  جل مقبض للمسام كلاسيك
                </button>
                <button
                  onClick={() => setSelectedFormula("serumDryAntiWrinkle")}
                  className={`w-full text-right py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer
                    ${selectedFormula === "serumDryAntiWrinkle" ? "bg-emerald-600 text-white shadow-md border-r-4 border-amber-500" : "hover:bg-slate-900 text-zinc-300"}`}
                >
                  سيروم مضاد للتجاعيد ونضارة
                </button>
              </div>

              {/* Formula detail presentation */}
              <div className="lg:col-span-8 bg-slate-50 rounded-2xl p-5 border border-slate-200/60 shadow-inner space-y-6">
                
                {/* Title block */}
                <div className="space-y-1.5">
                  <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
                    <FlaskConical className="w-5 h-5 text-emerald-600 shrink-0" />
                    {skincarePdfFormulas.find(x => x.id === selectedFormula)?.name || FORMULAS_DATA[selectedFormula]?.title}
                  </h4>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    {skincarePdfFormulas.find(x => x.id === selectedFormula)?.desc || "تفاصيل التركيب الفنية والأوزان لضمان إنتاج مستقر عالي اللزوجة بدون ترسيب."}
                  </p>
                </div>

                {/* Ingredients table representation */}
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                  <div className="grid grid-cols-12 bg-slate-900 text-white text-[11px] font-black p-3 text-right">
                    <div className="col-span-8">اسم المكون التجميلي والكيميائي</div>
                    <div className="col-span-4 text-left">الوزن / النسبة لكل 100 غرام</div>
                  </div>
                  
                  <div className="divide-y divide-slate-100">
                    {(skincarePdfFormulas.find(x => x.id === selectedFormula)?.items || FORMULAS_DATA[selectedFormula]?.items || []).map((item, idx) => (
                      <div key={idx} className="grid grid-cols-12 text-slate-700 text-xs font-semibold p-3 text-right hover:bg-slate-50 transition-colors">
                        <div className="col-span-8 flex items-center gap-1.5">
                          <CornerDownLeft className="text-emerald-500 w-3.5 h-3.5 shrink-0" />
                          <span>{item.name}</span>
                        </div>
                        <div className="col-span-4 text-left font-mono font-black text-emerald-800">{item.amount}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step by Step Manufacturing flow */}
                <div className="bg-emerald-950/5 border border-emerald-500/10 p-5 rounded-xl space-y-3">
                  <strong className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-emerald-600" />
                    ⚙️ الخطوات التصنيعية التفصيلية وتوجيهات الصناع (دليل 2026):
                  </strong>
                  
                  <div className="space-y-3.5 pt-2">
                    {skincarePdfFormulas.find(x => x.id === selectedFormula) ? (
                      skincarePdfFormulas.find(x => x.id === selectedFormula)?.steps.map((st, sidx) => (
                        <div key={sidx} className="flex gap-2.5 items-start">
                          <span className="w-5 h-5 rounded-md bg-emerald-600 text-white text-[10px] font-black font-mono flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                            {sidx + 1}
                          </span>
                          <p className="text-xs text-slate-600 leading-relaxed font-bold">{st}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-600 leading-relaxed font-bold">
                        {FORMULAS_DATA[selectedFormula]?.instructions || "اخلط المكونات على البارد بدقة متناهية تحت بيئة خالية من الغبار، وعقّم الحاويات للحفظ المستدام."}
                      </p>
                    )}
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Original layers & rutin display kept at bottom of formulas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <h4 className="text-sm font-black text-emerald-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <Activity className="w-4 h-4 text-emerald-600" />
                تحليل طبقات البشرة الثلاث تجميلياً
              </h4>
              <div className="space-y-3 text-xs leading-relaxed font-semibold text-slate-600">
                <p>
                  1. <strong className="text-emerald-850">البشرة (Epidermis):</strong> الطبقة الحامية الحاوية على الكيراتين وخلايا الميلانين. تحفز بالتقشير اللطيف (AHA/BHA).
                </p>
                <p>
                  2. <strong className="text-emerald-850">الأدمة (Dermis):</strong> المطبخ الحقيقي الحاوي للغدد الدهنية والمفرزة للكولاجين والايلاستين للمرونة.
                </p>
                <p>
                  3. <strong className="text-emerald-850">تحت الأدمة (Hypodermis):</strong> مجمع النسيج الدهني الأساسي لامتصاص الصدمات وحماية التغذية الوريدية.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <h4 className="text-sm font-black text-emerald-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                أنواع البشرة والروتين والتفادي العيني
              </h4>
              <div className="space-y-3 text-xs leading-relaxed font-semibold text-slate-600">
                <p>
                  🌅 <strong className="text-slate-900">البشرة الدهنية:</strong> مسام واسعة وزهم غزير. تدعم بـ (Salicylic Acid) والنياسيناميد (4%) لامتصاص الزيوت المفرطة.
                </p>
                <p>
                  🏜️ <strong className="text-slate-900">البشرة الجافة:</strong> تفتقر للدهون وتتهيأ للتجاعيد. تدعم بالمرطبات الكثيفة كزبدة الشيا واللانولين والهيالورونيك لحبس المياه.
                </p>
                <p>
                  ✨ <strong className="text-slate-900">العادية / المختلطة:</strong> معتدلة مريحة تجميلياً. تطهر بغسول يومي رقيق يعتمد على تكسابون مخفف وبيتائين رقيق.
                </p>
              </div>
            </div>

          </div>

          {/* Sunscreen display */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h4 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <Info className="w-5 h-5 text-amber-500" />
              قانون صياغة الـ SPF الكيميائي وحساب الحجب للشمس
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200/50 space-y-2">
                <span className="text-[11px] text-amber-800 font-extrabold block">قانون صياغة الـ SPF الرياضي:</span>
                <div className="p-3 bg-white border border-amber-200 rounded-lg font-mono text-center text-xs text-slate-900 font-black">
                  SPF = (الوقت اللازم لحرقة الجلد المحمي بالواقي) ÷ (الوقت اللازم لحرقة الجلد غير المحمي)
                </div>
                <p className="text-[10px] text-slate-600 leading-relaxed font-bold">
                  يزداد المعيار تزامناً مع نسبة حجب وتشتيت الأشعة البنفسجية قصيرة الموجة (UVB) وطويلة الموجة (UVA).
                </p>
              </div>

              <div className="space-y-3.5 text-xs text-slate-600 font-semibold leading-relaxed">
                <div>
                  <strong className="text-slate-900 block font-black">🕶️ الواقيات الفيزيائية (Physical Barrier):</strong>
                  تبني حاجز صلب يعكس الحزم الضوئية كلياً مثل ثنائي أكسيد التيتانيوم (TiO₂ غاية 3%) وأكسيد الزنك المعقم (ZnO غاية 4%).
                </div>
                <div>
                  <strong className="text-slate-900 block font-black">🧪 الواقيات الكيميائية (Chemical Filter):</strong>
                  تمتص الأشعة وتشتتها كحرارة رفيقة مستقرة مثل بنزوفينون (2-6%) وعامل Cinnamate (غاية 10%).
                </div>
              </div>
            </div>
          </div>

        </div>
      )}


      {/* TAB 2: DETAILED REGULATORY, ADHERENCE & GMP STANDARDS */}
      {activeTab === "gmp" && (
        <div className="space-y-6 animate-scale-up">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left side: Key PDF Guidelines */}
            <div className="lg:col-span-7 space-y-5">
              
              <div className="bg-emerald-950/40 p-5 rounded-2xl border border-emerald-500/20 text-slate-100 relative overflow-hidden space-y-2">
                <h4 className="text-sm font-black text-white flex items-center gap-1.5 border-b border-emerald-800 pb-2">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  أبرز النقاط الجوهرية (دليل مايو 2026)
                </h4>
                <ul className="space-y-2.5 text-xs font-semibold leading-relaxed text-zinc-300">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <span><strong>التوافق التنظيمي الدقيق:</strong> التزام كامل بمعايير إدارة الغذاء والدواء الأمريكية (FDA)، وقانون MoCRA، ولوائح مستحضرات التجميل البريطانية (UK Cosmetic Products Regulation) لعام 2026.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <span><strong>صيغ مخصصة للبشرة:</strong> نسب تركيب مدروسة لكل 100 جرام تناسب الأنسجة البشرية الجافة والدهنية والعادية للحد من أعراض التحسس العارض.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <span><strong>إجراءات جودة صارمة:</strong> توفير خطوات غسيل وتعقيم للمعدات ومراقبة تطابق الـ pH ومعمليات اختبار ثبات المستحضرات لرفع مستوى الإنتاج بالبصرة.</span>
                  </li>
                </ul>
              </div>

              {/* Regulatory standard details split */}
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                  <FileText className="w-5 h-5 text-emerald-600" />
                  معايير السلامة التجميلية الدولية لعام 2026
                </h4>

                <div className="space-y-4">
                  
                  <div className="p-4 bg-slate-50 rounded-xl space-y-1.5 border border-slate-150">
                    <span className="px-2.5 py-1 bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-black rounded-md uppercase">
                      إدارة الغذاء والدواء الأمريكية (FDA - MoCRA)
                    </span>
                    <strong className="text-xs text-slate-800 block font-black pt-1">
                      قانون تنظيم مستحضرات التجميل المحدث وتصاريح مسببات الحساسية:
                    </strong>
                    <p className="text-xs text-slate-600 leading-relaxed font-bold">
                      يركز هذا القانون بقوة على وجوب تسجيل المجمعات والمصانع والإفصاح الكامل عن الأطوار. واعتباراً من <strong className="text-rose-600 font-extrabold">1 أغسطس 2026</strong>، يفرض القانون الإفصاح التفصيلي عن عدد <strong className="text-rose-600 font-extrabold">81 مسبباً شائعاً للحساسية</strong> في العطور والمركبات عند تجاوزها نسبة مئوية محددة لتعزيز صحة وسلامة المستهلك الجسدية.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl space-y-1.5 border border-slate-150">
                    <span className="px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-black rounded-md uppercase">
                      المملكة المتحدة (UK Cosmetics Products Regulation 2026)
                    </span>
                    <strong className="text-xs text-slate-800 block font-black pt-1">
                      الحظر الشامل للمواد الخطيرة وقوانين البث التجاري:
                    </strong>
                    <p className="text-xs text-slate-600 leading-relaxed font-bold">
                      تتضمن اللوائح المحدثة لعام 2026 قيوداً صارمة وبطلاً مطلقاً لاستخدام المواد والطلائع من فئة <strong className="text-rose-600 font-extrabold text-xs">CMRs</strong> (المسرطنة، أو المسببة للطفرات الوراثية، أو المؤثرة على التكاثر الإنجابي). مع فرض كتابة أسماء المكونات باللغة الموحدة الكيميائية <strong className="text-emerald-600 font-bold">INCI</strong> وتدوين تاريخ الانتهاء الواضح ورقم الفترة المقررة بعد الفتح PAO بشكل مرئي للمستخدم.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl space-y-1.5 border border-slate-150">
                    <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-black rounded-md uppercase">
                      ممارسات التصنيع الجيدة (ISO 22716 - Cosmetics GMP)
                    </span>
                    <strong className="text-xs text-slate-800 block font-black pt-1">
                      توجيهات ضبط وتطهير المياه الكيمياوية:
                    </strong>
                    <p className="text-xs text-slate-600 leading-relaxed font-bold">
                      تحدد الممارسات الجيدة شروط بيئة المختبر النظيفة لضمان منتجات معملية مستدامة خالية من الملوثات المجهرية والعنقودية عبر استخدام مياه مكررة ثلاثياً وفحص جراثيم الأجهزة وأوعية التحريك الدافئة بانتظام.
                    </p>
                  </div>

                </div>
              </div>

            </div>

            {/* Right side: INTERACTIVE RADAR CHART */}
            <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
              
              <div className="space-y-1">
                <span className="text-[10px] text-emerald-600 font-black block">تحليل بياني راداري علمي لتصنيف مستحضرات التجميل:</span>
                <strong className="text-sm font-black text-slate-900 block">📊 أهمية ممارسات التصنيع والتحديات</strong>
                <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                  (رسم مخطط راداري محاكي من الدليل) يمثل الشكل الخارجي الأهمية النسبية لتأثير الممارسات المعملية، بينما يرمز الداخلي الصغير لمستوى التحدي المتوقع للكيميائي.
                </p>
              </div>

              {/* SVG Radar Chart Representation */}
              <div className="flex justify-center items-center py-4 relative">
                
                <svg viewBox="0 0 300 280" width="100%" className="max-w-[280px] drop-shadow-sm select-none">
                  
                  {/* Grid Rings */}
                  <polygon points="150,60 228,105 228,195 150,240 72,195 72,105" fill="none" stroke="#e2e8f0" strokeWidth="1" />
                  <polygon points="150,90 202,120 202,180 150,210 98,180 98,120" fill="none" stroke="#e2e8f0" strokeWidth="1" />
                  <polygon points="150,120 176,135 176,165 150,180 124,165 124,135" fill="none" stroke="#e2e8f0" strokeWidth="1" />
                  
                  {/* Axes Lines */}
                  {radarAxes.map((ax, idx) => (
                    <line key={idx} x1="150" y1="150" x2={ax.x} y2={ax.y} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2" />
                  ))}

                  {/* Polygon 1: Importance (Outer Emerald Area) */}
                  <polygon 
                    points={importancePointsStr} 
                    fill="rgba(16, 185, 129, 0.18)" 
                    stroke="#10b981" 
                    strokeWidth="2.5" 
                    className="transition-all duration-300"
                  />

                  {/* Polygon 2: Challenges (Inner Amber Area) */}
                  <polygon 
                    points={challengePointsStr} 
                    fill="rgba(245, 158, 11, 0.22)" 
                    stroke="#f59e0b" 
                    strokeWidth="2" 
                    className="transition-all duration-300"
                  />

                  {/* Hot Interactive Areas for hover states */}
                  {radarAxes.map((ax, idx) => {
                    const importancePt = getRadarPoint(idx, ax.importance);
                    const challengePt = getRadarPoint(idx, ax.challenge);
                    const isHovered = hoveredRadarAxis === idx;

                    return (
                      <g key={idx} className="cursor-pointer" onMouseEnter={() => setHoveredRadarAxis(idx)} onMouseLeave={() => setHoveredRadarAxis(null)}>
                        {/* Axes label text elements */}
                        <text 
                          x={ax.textX} 
                          y={ax.textY} 
                          fill={isHovered ? "#047857" : "#475569"} 
                          fontSize="9.5" 
                          fontWeight="bold" 
                          textAnchor="middle"
                          className="transition-colors duration-200"
                        >
                          {ax.name}
                        </text>

                        {/* Outer importance dot */}
                        <circle 
                          cx={importancePt.x} 
                          cy={importancePt.y} 
                          r={isHovered ? "5.5" : "3.5"} 
                          fill="#10b981" 
                          stroke="#ffffff" 
                          strokeWidth="1.5" 
                        />

                        {/* Inner challenge dot */}
                        <circle 
                          cx={challengePt.x} 
                          cy={challengePt.y} 
                          r={isHovered ? "4" : "3"} 
                          fill="#f59e0b" 
                          stroke="#ffffff" 
                          strokeWidth="1" 
                        />
                      </g>
                    );
                  })}
                  
                  {/* Center Dot */}
                  <circle cx="150" cy="150" r="2.5" fill="#1e293b" />

                </svg>

              </div>

              {/* Interactive Radar Verdict panel */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 min-h-[96px] flex flex-col justify-center">
                {hoveredRadarAxis !== null ? (
                  <div className="space-y-1 text-right">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs text-emerald-900 font-black">
                        📌 {radarAxes[hoveredRadarAxis].name}
                      </strong>
                      <div className="flex items-center gap-2 font-mono text-[10px] font-bold">
                        <span className="text-emerald-600">الأهمية: 5/{radarAxes[hoveredRadarAxis].importance}</span>
                        <span className="text-amber-600">التحدي: 5/{radarAxes[hoveredRadarAxis].challenge}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-bold">
                      {radarAxes[hoveredRadarAxis].desc}
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-2">
                    <p className="text-[11px] text-slate-400 font-extrabold flex items-center justify-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
                      مرر مؤشر الماوس فوق نقاط الرسم البياني رغبة في استبيان التحديات والتقييم!
                    </p>
                  </div>
                )}
              </div>

            </div>

          </div>

          {/* Core Manufacturing Alerts Guidelines list */}
          <div className="bg-white p-5 rounded-2xl border border-slate-105 shadow-xs space-y-4">
            <h4 className="text-sm font-black text-rose-900 flex items-center gap-2 border-b border-rose-100 pb-2.5">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              تنبيهات وتوجيهات تصنيعية حاسمة (سلسلة الإنتاج السليم)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-xl space-y-1.5">
                <strong className="text-xs font-black text-slate-850 block">🧫 1. النظافة والتعقيم الشامل للمعمل:</strong>
                <p className="text-[11px] text-slate-600 leading-relaxed font-bold">
                  يجب تطهير معدات دمج الأطوار والتحريك بمحلول كحول مائي بتركيز 70% وتطبيق شروط التعقيم للمياه لمنع العفن الفطري الخفي المنشأ الكامن في حواف الصمامات والمحابس.
                </p>
              </div>

              <div className="p-4 bg-orange-50/30 border border-orange-100 rounded-xl space-y-1.5">
                <strong className="text-xs font-black text-slate-850 block">📜 2. فحص مطابقة COA للمواد الخام:</strong>
                <p className="text-[11px] text-slate-600 leading-relaxed font-bold">
                  المهندس ملتزم باستخدام المذيبات والشحوم المرفق معها شهادات التحليل الكيمياوية (Certificates of Analysis) لفرز الشوائب والتأكد التام من تراكيز الخامات المستوردة.
                </p>
              </div>

              <div className="p-4 bg-emerald-50/20 border border-emerald-100 rounded-xl space-y-1.5">
                <strong className="text-xs font-black text-slate-850 block">🌡️ 3. التحكم بالحرارة أثناء الاستحلاب:</strong>
                <p className="text-[11px] text-slate-600 leading-relaxed font-bold">
                  انصهار دهون الستيريك أسيد أو مستحلب الشمع يتطلب حرارة 70-75 مئوية. أي هبوط بالحرارة قبل انتهاء الاستحلاب الكلي يسبب تبلوراً وفصلاً مبكراً للأطوار الكريمية.
                </p>
              </div>

              <div className="p-4 bg-indigo-50/25 border border-indigo-100 rounded-xl space-y-1.5">
                <strong className="text-xs font-black text-slate-850 block">📑 4. التوثيق المنهجي للدفعات:</strong>
                <p className="text-[11px] text-slate-600 leading-relaxed font-bold">
                  تسجيل الدفعات (Batches)، والأوزان الحقيقية، والـ pH النهائي، وتاريخ الإنتاج هو الضمان الجوهري لتتبع مصادر وتعديل الخلل التكويني لاحقاً.
                </p>
              </div>

            </div>
          </div>

        </div>
      )}


      {/* TAB 3: pH MEASURE & COMPARATIVE ANALYTICS */}
      {activeTab === "ph" && (
        <div className="space-y-6 animate-scale-up">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Interactive pH Advisor Box */}
            <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-5">
              
              <div className="space-y-1 border-b border-slate-100 pb-3">
                <span className="text-[10px] text-emerald-600 font-black block">محاكاة معملية لتوجيهات الكيميائي بالبصرة:</span>
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <Sliders className="w-5 h-5 text-emerald-600" />
                  جهاز فحص معالجة وموازنة الـ pH
                </h3>
              </div>

              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                حدد فئة المستحضر المستهدف، ثم قم بجر مؤشر شريط الـ pH لفحصه والتحقق من سلامة المدى الموصى به والمقترح لمعالجة الخلل فورياً.
              </p>

              {/* Target Buttons selection */}
              <div className="grid grid-cols-4 gap-2">
                <button
                  onClick={() => handleSetTargetPh("cream")}
                  className={`py-2.5 px-1 bg-slate-50 hover:bg-slate-100 border text-[11px] font-black rounded-lg transition-all cursor-pointer text-center
                    ${phTargetProduct === "cream" ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold" : "border-slate-200 text-slate-600"}`}
                >
                  🍦 الكريمات
                  <span className="block text-[8px] opacity-70">4.5 - 5.5</span>
                </button>

                <button
                  onClick={() => handleSetTargetPh("gel")}
                  className={`py-2.5 px-1 bg-slate-50 hover:bg-slate-100 border text-[11px] font-black rounded-lg transition-all cursor-pointer text-center
                    ${phTargetProduct === "gel" ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold" : "border-slate-200 text-slate-600"}`}
                >
                  🧪 الجل الهلامي
                  <span className="block text-[8px] opacity-70">4.5 - 6.0</span>
                </button>

                <button
                  onClick={() => handleSetTargetPh("wash")}
                  className={`py-2.5 px-1 bg-slate-50 hover:bg-slate-100 border text-[11px] font-black rounded-lg transition-all cursor-pointer text-center
                    ${phTargetProduct === "wash" ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold" : "border-slate-200 text-slate-600"}`}
                >
                  🫧 الغسول
                  <span className="block text-[8px] opacity-70">4.5 - 6.5</span>
                </button>

                <button
                  onClick={() => handleSetTargetPh("toner")}
                  className={`py-2.5 px-1 bg-slate-50 hover:bg-slate-100 border text-[11px] font-black rounded-lg transition-all cursor-pointer text-center
                    ${phTargetProduct === "toner" ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold" : "border-slate-200 text-slate-600"}`}
                >
                  🌸 التونر
                  <span className="block text-[8px] opacity-70">4.0 - 5.5</span>
                </button>
              </div>

              {/* Slider for pH simulation */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-xs font-black font-mono">
                  <span className="text-zinc-400">قلوي (碱) 14</span>
                  <span className="text-xl text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                    pH {testPh.toFixed(1)}
                  </span>
                  <span className="text-zinc-400">حمضي (酸) 1.0</span>
                </div>

                <div className="relative pt-1">
                  <input 
                    type="range"
                    min="1.0"
                    max="14.0"
                    step="0.1"
                    value={testPh}
                    onChange={(e) => setTestPh(parseFloat(e.target.value))}
                    className="w-full h-2.5 bg-gradient-to-r from-red-600 via-yellow-400 via-green-500 via-blue-500 to-purple-800 rounded-lg appearance-none cursor-pointer accent-slate-900" 
                  />
                  
                  {/* Target Safe indicator bar overlay */}
                  <div className="flex justify-between text-[11px] text-zinc-400 font-bold px-1 pt-1.5">
                    <span>حمضي</span>
                    <span>معتدل (7.0)</span>
                    <span>قلوي</span>
                  </div>
                </div>
              </div>

              {/* Simulation Result feedback pane */}
              <div className={`p-4.5 rounded-2xl border text-right transition-all duration-300
                ${phVerdict.status === "safe" ? "bg-emerald-50/50 border-emerald-500/20 text-emerald-950" : ""}
                ${phVerdict.status === "acidic" ? "bg-red-50/60 border-red-500/20 text-red-950" : ""}
                ${phVerdict.status === "alkaline" ? "bg-amber-50/60 border-amber-500/20 text-amber-950" : ""}
              `}>
                <div className="flex items-start gap-3">
                  <span className={`p-2 rounded-xl mt-0.5 shrink-0
                    ${phVerdict.status === "safe" ? "bg-emerald-100 text-emerald-700" : ""}
                    ${phVerdict.status === "acidic" ? "bg-red-100 text-red-700" : ""}
                    ${phVerdict.status === "alkaline" ? "bg-amber-100 text-amber-700" : ""}
                  `}>
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                  
                  <div className="space-y-1.5">
                    <strong className="text-xs font-black">{phVerdict.title}</strong>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-bold">
                      {phVerdict.desc}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Custom Interactive BAR Analytics Chart resembling Page 12's diagram */}
            <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
              
              <div className="space-y-1">
                <span className="text-[10px] text-amber-600 font-black block">مقارنة فنية للأثر الخلوي للمستحضرات:</span>
                <strong className="text-sm font-black text-slate-900">📊 تقييم خصائص مستحضرات العناية</strong>
                <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                  بالمطابقة مع المخطط البياني في الصفحة 12 من دليل تصنيع مستحضرات العناية بالبشرة للعام 2026.
                </p>
              </div>

              {/* Selector buttons for chart key filter */}
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setSelectedChartKey("hydration")}
                  className={`flex-1 py-2 text-[10.5px] font-black rounded-lg transition-all cursor-pointer text-center
                    ${selectedChartKey === "hydration" ? "bg-white text-slate-900 shadow-xs font-bold" : "text-slate-500 hover:text-slate-800"}`}
                >
                  💧 نسبة الترطيب
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChartKey("oil")}
                  className={`flex-1 py-2 text-[10.5px] font-black rounded-lg transition-all cursor-pointer text-center
                    ${selectedChartKey === "oil" ? "bg-white text-slate-900 shadow-xs font-bold" : "text-slate-500 hover:text-slate-800"}`}
                >
                  🧪 التحكم بالدهون
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChartKey("gentle")}
                  className={`flex-1 py-2 text-[10.5px] font-black rounded-lg transition-all cursor-pointer text-center
                    ${selectedChartKey === "gentle" ? "bg-white text-slate-900 shadow-xs font-bold" : "text-slate-500 hover:text-slate-800"}`}
                >
                  🛡️ اللطافة على البشرة
                </button>
              </div>

              {/* Metrics Display with beautifully rendered progress bars */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1 text-right">
                  <strong className="text-xs text-slate-800 block font-black">
                    {comparativeMetrics[selectedChartKey].title}
                  </strong>
                  <p className="text-[10.5px] text-slate-500 font-semibold leading-relaxed">
                    {comparativeMetrics[selectedChartKey].desc}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {comparativeMetrics[selectedChartKey].items.map((item, idx) => {
                    const widthPercent = (item.val / 10) * 100;
                    return (
                      <div key={idx} className="space-y-1 text-right relative">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                          <span>{item.label}</span>
                          <span className="font-mono text-emerald-850 font-black">{item.val} / 10</span>
                        </div>
                        
                        {/* Background line bar */}
                        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200/40 relative">
                          {/* Colored bar fill */}
                          <div 
                            className={`h-full ${item.color} rounded-full transition-all duration-700 ease-out`} 
                            style={{ width: `${widthPercent}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Legend explanation notes */}
                <div className="text-[9.5px] text-zinc-500 text-center leading-relaxed pt-2 border-t border-slate-100 select-none">
                  * تم توثيق المعايرة المذكورة بناء على فحص الخلايا السطحية القرنية وتماسك مستحلب الهيدروجين المائي بالبصرة.
                </div>

              </div>

            </div>

          </div>

        </div>
      )}


      {/* TAB 4: ADVANCED DEEP SKINCARE FAQ AND RETRIEVED ACADEMIC REFERENCES */}
      {activeTab === "faq" && (
        <div className="space-y-6 animate-scale-up">
          
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <HelpCircle className="w-5 h-5 text-emerald-600" />
              الأسئلة العلمية الشائعة وأقوال الخبراء (دليل 2026)
            </h3>

            {/* Accordion Questions List */}
            <div className="space-y-3.5">
              
              <div className="p-4.5 bg-slate-50 rounded-xl space-y-2 border border-slate-150 text-right">
                <span className="text-[10px] text-emerald-600 font-black block">سؤال رقم 1:</span>
                <strong className="text-xs text-slate-900 block font-black">
                  ما هي أهمية ضبط درجة الحموضة (pH) في مستحضرات التجميل؟
                </strong>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  تعتبر درجة الحموضة (pH) حاسمة لعدة أسباب: أولاً، لضمان توافق المنتج مع درجة حموضة البشرة الطبيعية (حوالي 4.5 إلى 5.5) للحفاظ على حاجز البشرة الحمضي الصحي ومنع التهيج. ثانياً، لضمان استقرار التركيبة ومنع فصل المكونات أو تبلورها. ثالثاً، لضمان فعالية المواد الحافظة والمواد الفعالة التي تعمل بشكل أفضل ضمن نطاق pH معين.
                </p>
              </div>

              <div className="p-4.5 bg-slate-50 rounded-xl space-y-2 border border-slate-150 text-right">
                <span className="text-[10px] text-emerald-600 font-black block">سؤال رقم 2:</span>
                <strong className="text-xs text-slate-900 block font-black">
                  ما هي أبرز التغييرات التنظيمية التي ستدخل حيز التنفيذ في عام 2026 للأجهزة التجميلية؟
                </strong>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  من أبرز التغييرات التلقائية لعام 2026 هي التحديثات الهيكلية في لوائح الفاعلية لإدارة الغذاء والدواء الأمريكية (FDA) وقانون تنظيم مستحضرات التجميل (MoCRA)، والذي سيتطلب اعتباراً من 1 أغسطس 2026 الإفصاح عن 81 مسبباً للحساسية الشائعة في العطور عند تجاوز تراكيز متغيرة. كما تشمل اللوائح المحدثة للمملكة المتحدة قيوداً إضافية تمنع استخدام مواد فئة CMRs، مع اشتراط مطابقة كاملة لشروط الـ INCI للتسميات وفترات الاستخدام بعد الفتح PAO.
                </p>
              </div>

              <div className="p-4.5 bg-slate-50 rounded-xl space-y-2 border border-slate-150 text-right">
                <span className="text-[10px] text-emerald-600 font-black block">سؤال رقم 3:</span>
                <strong className="text-xs text-slate-900 block font-black">
                  ما الفرق الجوهري العلمي بين الكريم والجل من حيث التركيبة والاستخدام؟
                </strong>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  الكريمات هي مستحلبات غنية ومترابطة تحتوي بوضوح على مرحلتين زيتية ومائية يتم دمجهما عبر مستحلبات دهنية، مما يجعلها غنية بالمرطبات المغذية المناسبة للبشرة الجافة والعادية. أما الجل، فهو مستحضر هلامي مائي خفيف يعتمد كلياً على تشتيت عوامل التبلور الكهروستاتيكية (ككربومير 940) وهو سريع الامتصاص، غير زيتي، ومريح للبشرة الدهنية والمختلطة.
                </p>
              </div>

              <div className="p-4.5 bg-slate-50 rounded-xl space-y-2 border border-slate-150 text-right">
                <span className="text-[10px] text-emerald-600 font-black block">سؤال رقم 4:</span>
                <strong className="text-xs text-slate-900 block font-black">
                  لماذا تعتبر اختبارات الثبات والسلامة الميكروبيولوجية ضرورية كجزء من الـ GMP؟
                </strong>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  اختبارات الثبات تقيم مدى محافظة المنتج على خصائصه الفيزيائية من لون ولزوجة ورائحة بمرور الوقت وتحت تأثير درجات الحرارة والرطوبة المختلفة، مما يضمن عمر تخزين آمن للمستهلك. وأما الاختبارات الميكروبيولوجية فهي صمام الأمان الأبرز للتأكيد التام من خلو المنتج من الجراثيم الضارة كالعفن والعنقوديات، تفادياً للتسبب في التهابات بكتيرية حادة لعين وجسد المستهلك.
                </p>
              </div>

              <div className="p-4.5 bg-slate-50 rounded-xl space-y-2 border border-slate-150 text-right">
                <span className="text-[10px] text-emerald-600 font-black block">سؤال رقم 5:</span>
                <strong className="text-xs text-slate-900 block font-black">
                  ما هي المكونات الكيماوية التي يجب تفاديها جذرياً للبشرة الحساسة المتشققة؟
                </strong>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  للبشرة الحساسة والمتشققة مسبقاً، يفضل بشدة تفادي المكونات القلوية المخرشة مثل التكسابون / SLS الكاشط للأدمة، الكحولات سريعة الجفاف بالتركيزات المرتفعة، الألوان الصناعية غير النفطية العارية، العطور المخلطة بتركيز مفرط، ومركبات الحفظ كالفورمالدهيد المقاومة للفطريات لكنها تخرش الأنسجة الحساسة.
                </p>
              </div>

            </div>

          </div>

          {/* Retrieved PDF References logs */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h4 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              المراجع والروابط المهنية ذات الصلة بالدليل
            </h4>
            
            <p className="text-xs text-slate-500 font-semibold leading-relaxed text-right">
              بموجب الفهرسة والأبحاث المستخرجة من مستند دليل التصنيع التجميلي لمستحضرات الأدمة:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              
              <a 
                href="https://www.ithosglobal.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-150 transition-all text-right block space-y-1 group"
              >
                <span className="text-[10px] text-emerald-600 font-black block group-hover:underline">ithosglobal.com 🌐</span>
                <strong className="text-xs text-slate-800 font-bold block">
                  Global Cosmetic Regulatory Updates - US, EU, UK & Canada 2026
                </strong>
                <p className="text-[9.5px] text-zinc-500 font-semibold">تحديثات الأنظمة واللوائح المعتمدة لتجهيز أوراق المطابقة.</p>
              </a>

              <a 
                href="https://www.cosmeservice.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-150 transition-all text-right block space-y-1 group"
              >
                <span className="text-[10px] text-emerald-600 font-black block group-hover:underline">cosmeservice.com 🌐</span>
                <strong className="text-xs text-slate-800 font-bold block">
                  UK Cosmetics Regulation 2026 Updates and Bans
                </strong>
                <p className="text-[9.5px] text-zinc-500 font-semibold">بند قرارات حظر المواد المسرطنة وتغيير التسميات التجارية والتسجيل.</p>
              </a>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 text-right space-y-1">
                <span className="text-[10px] text-zinc-400 font-black block">قاعدة بيانات ChemLinked 🔬</span>
                <strong className="text-xs text-slate-800 font-bold block">
                  Overview of Global Cosmetic Regulations Taking Effect in 2026
                </strong>
                <p className="text-[9.5px] text-zinc-500 font-semibold">قوانين MoCRA ودول شرق آسيا والشرق الأوسط.</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 text-right space-y-1">
                <span className="text-[10px] text-zinc-400 font-black block">مجلة GOV.UK 🏛️</span>
                <strong className="text-xs text-slate-800 font-bold block">
                  EM on regulation on cosmetics of certain substances (COM(2026)15)
                </strong>
                <p className="text-[9.5px] text-zinc-500 font-semibold">البوابة الرسمية للمواصفات الحكومية ببريطانيا والمملكة المتحدة.</p>
              </div>

            </div>

            <div className="text-[10px] text-zinc-400 text-center leading-relaxed pt-2">
              الهيئة العامة للمهندسين الكيميائيين بالبصرة • كافة براءات ومحققات صياغات دليل مايو 2026 محفوظة قانونياً.
            </div>

          </div>

        </div>
      )}


      {/* Critical Acne Notice Board keeps the safety message originally found in SkinCare */}
      <div className="bg-rose-50 border border-rose-250/70 rounded-2xl p-5 text-rose-950 shadow-2xs">
        <div className="flex items-start gap-4">
          <span className="p-2.5 bg-rose-100 text-rose-750 rounded-xl flex-shrink-0 animate-pulse">
            <ShieldAlert className="w-6 h-6" />
          </span>
          <div className="space-y-1.5 text-right">
            <h4 className="text-xs font-black text-rose-900 flex items-center gap-2 leading-none">
              🚨 ملحق تشخيصي حاسم: حب الشباب الالتهابي النازّ الصديدي
            </h4>
            <p className="text-[11px] font-bold leading-relaxed text-slate-700">
              تُعامل البثور العادية الخفيفة بمركبات الكبريت الطبي وحمض الساليسيليك بتركيز 0.5-2%. لكن إذا كانت البثور مأثرة حمراء مشعلة ومتوذمة ونازة بالدم الصديدي، هذا <strong className="text-rose-800 font-extrabold underline">ممنوع منعاً باتاً</strong> للخلطات الوصفية التجميلية التقليدية وتعد حالة طبية مستعصية تتطلب الإحالة العاجلة فورياً إلى استشاري الأمراض الجلدية لتلقي المضادات الحيوية والمغذيات تحت الكشف الطبي خشية تلف الأنسجة ووقوع ندوب تليف دائمة بالوجنتين.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
