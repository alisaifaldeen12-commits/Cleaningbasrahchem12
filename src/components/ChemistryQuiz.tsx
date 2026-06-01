import React, { useState } from "react";
import { QUIZ_QUESTIONS_DATA } from "../data";
import { HelpCircle, Award, CheckCircle2, XCircle, ArrowLeft, RefreshCw } from "lucide-react";

export default function ChemistryQuiz() {
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [answeredState, setAnsweredState] = useState(false); // whether current question is answered

  const handleSelectOption = (optIdx: number) => {
    if (answeredState) return; // ignore subsequent clicks
    setSelectedOpt(optIdx);
    setAnsweredState(true);

    const questionObj = QUIZ_QUESTIONS_DATA[qIndex];
    if (optIdx === questionObj.correct) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOpt(null);
    setAnsweredState(false);
    setQIndex(qIndex + 1);
  };

  const handleRestart = () => {
    setQIndex(0);
    setScore(0);
    setSelectedOpt(null);
    setAnsweredState(false);
  };

  const totalQuestions = QUIZ_QUESTIONS_DATA.length;
  const isFinished = qIndex >= totalQuestions;

  // Custom rank depending on result
  const getRankAndQuote = (finalScore: number) => {
    const pct = (finalScore / totalQuestions) * 100;
    if (pct >= 90) return { rank: "🔬 مهندس تجميل كيميائي خبير بالبصرة", quote: "مذهل! معرفتك بدساتير الصياغة وأوزان HLB ونسب الإضافة مثالية وجديرة بالاعتماد الفني الدولي.", color: "text-amber-500" };
    if (pct >= 70) return { rank: "🎓 كيميائي ممارس متميز", quote: "رائع جداً! استيعاب ممتاز لقوانين تمديد الزيوت وشحنات منشطات السطح الكاتيونية والأنيونية.", color: "text-emerald-500" };
    if (pct >= 50) return { rank: "🧪 كيميائي مساعد مبتدئ", quote: "جيد. تمتلك الأسس الهامة الأساسية ولكن ينصح بقراءة جدول النسب والمعايير لضبط صياغة مستحضراتك مستقبلاً.", color: "text-blue-500" };
    return { rank: "📚 كيميائي تحت التدريب", quote: "يرجى الاطلاع بتمعّن على ملحق السلامة وقاموس الأسماء التجارية التجريبية وإعادة الاختبار لتمكين مستواك الفني.", color: "text-rose-500" };
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800 max-w-3xl mx-auto">
      
      <div className="mb-2">
        <h3 className="text-xl font-black text-slate-900 border-r-4 border-emerald-600 pr-3.5 flex items-center gap-2">
          📝 اختبار التقييم المعرفي لكيمياء كوزمتك التجميل
        </h3>
        <p className="text-[11px] text-zinc-450 font-bold pr-4 mt-1">خُض هذا الاختبار العلمي المكون من 10 قضايا كيميائية تجميلية لقياس مدى كفاءتك الهندسية</p>
      </div>

      {!isFinished ? (
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          {/* Header Stats */}
          <div className="flex justify-between items-center text-xs font-bold border-b border-slate-100 pb-4">
            <span className="text-zinc-550">مسألة {qIndex + 1} من {totalQuestions}</span>
            <span className="text-emerald-600">النقاط الصالحة: {score}</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
              style={{ width: `${((qIndex) / totalQuestions) * 100}%` }}
            ></div>
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            <span className="p-1 px-2.5 bg-zinc-50 border border-slate-200 text-zinc-500 rounded-lg text-[10px] font-bold block w-max select-none">سؤال كيميائي تفاعلي</span>
            <h4 className="text-sm md:text-base font-black text-slate-900 leading-normal select-text">
              {QUIZ_QUESTIONS_DATA[qIndex].q}
            </h4>
          </div>

          {/* Options deck */}
          <div className="space-y-3">
            {QUIZ_QUESTIONS_DATA[qIndex].options.map((opt, idx) => {
              const isCorrectOpt = idx === QUIZ_QUESTIONS_DATA[qIndex].correct;
              const isUserSelected = idx === selectedOpt;
              
              let optStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300";
              let statusIcon = null;

              if (answeredState) {
                if (isCorrectOpt) {
                  optStyle = "bg-emerald-50 border-emerald-400 text-emerald-950 font-black";
                  statusIcon = <CheckCircle2 className="w-4 h-4 text-emerald-600 ml-2" />;
                } else if (isUserSelected) {
                  optStyle = "bg-rose-50 border-rose-400 text-rose-950 font-black";
                  statusIcon = <XCircle className="w-4 h-4 text-rose-600 ml-2" />;
                } else {
                  optStyle = "bg-slate-50/50 border-slate-150 text-slate-400 opacity-60";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={answeredState}
                  className={`
                    w-full text-right p-4 rounded-xl border-2 text-xs font-bold transition-all flex items-center justify-between
                    ${optStyle} ${!answeredState ? "cursor-pointer active:scale-[0.99]" : "cursor-default"}
                  `}
                >
                  <span className="flex items-center">
                    {statusIcon}
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Explanation Render Card */}
          {answeredState && (
            <div className="p-4 bg-emerald-50/30 border border-emerald-100 rounded-xl space-y-1.5 animate-scale-up select-text">
              <strong className="text-emerald-850 font-black text-xs">💡 التفسير الكيميائي العلمي:</strong>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                {QUIZ_QUESTIONS_DATA[qIndex].explanation}
              </p>
            </div>
          )}

          {/* Click to Next Action Buttons */}
          {answeredState && (
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNextQuestion}
                className="px-6 py-2.5 bg-slate-900 border border-slate-800 hover:bg-emerald-800 hover:border-emerald-700 text-white font-black text-xs rounded-xl tracking-tight flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                المسألة التالية
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Finished Screen Board rendering */
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 text-white border border-emerald-800/20 p-8 rounded-3xl text-center space-y-6 shadow-2xl animate-scale-up">
          <div className="w-16 h-16 bg-slate-900 border-2 border-amber-500/50 rounded-full flex items-center justify-center mx-auto text-amber-500 shadow-xl">
            <Award className="w-8 h-8 animate-bounce" />
          </div>

          <div className="space-y-2">
            <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">النتيجة والدرجة الهندسية النهائية:</p>
            <h4 className="text-5xl font-black text-white font-mono tracking-tight pb-2">
              {score} / {totalQuestions}
            </h4>
            <p className="text-[10px] text-zinc-500 font-bold bg-slate-900 rounded-full px-4 py-1 inline-block border border-slate-800">
              حاصل الدرجة = {Math.round((score / totalQuestions) * 100)}%
            </p>
          </div>

          {/* Rank rendering */}
          <div className="p-5 bg-slate-950/60 rounded-2xl border border-slate-900/60 max-w-md mx-auto space-y-2.5">
            <span className={`text-base font-black ${getRankAndQuote(score).color}`}>
              {getRankAndQuote(score).rank}
            </span>
            <p className="text-xs text-slate-300 font-semibold leading-relaxed" style={{ textJustify: "inter-word" }}>
              "{getRankAndQuote(score).quote}"
            </p>
          </div>

          <div className="pt-2 flex justify-center">
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-slate-950 font-black text-xs rounded-xl tracking-tight flex items-center justify-center gap-1.5 cursor-pointer shadow-lg transition-transform active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              إعادة خوض الاختبار الكيميائي
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
