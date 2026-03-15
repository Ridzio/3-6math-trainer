import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Check } from 'lucide-react';
import { motion } from 'motion/react';

const QUESTIONS = [
  { id: 1, text: '24 + 37 + 6', answer: 67 },
  { id: 2, text: '27 + 8 + 13 + 12', answer: 60 },
  { id: 3, text: '52 + 6 + 14 + 8', answer: 80 },
  { id: 4, text: '85 + 9 + 5', answer: 99 },
  { id: 5, text: '47 + 5 + 3 + 35', answer: 90 },
  { id: 6, text: '19 + 26 + 4 + 21', answer: 70 },
  { id: 7, text: '12 + 9 + 61', answer: 82 },
  { id: 8, text: '11 + 3 + 57', answer: 71 },
  { id: 9, text: '32 + 34 + 8', answer: 74 },
  { id: 10, text: '45 + 31 + 9 + 15', answer: 100 },
];

export default function App() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [attempts, setAttempts] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [results, setResults] = useState<Record<number, boolean>>({});

  const handleInputChange = (id: number, value: string) => {
    if (isFinished) return;
    // Only allow numbers
    if (value !== '' && !/^\d+$/.test(value)) return;
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const checkAnswers = () => {
    const newResults: Record<number, boolean> = {};
    let allCorrect = true;

    QUESTIONS.forEach(q => {
      const isCorrect = parseInt(answers[q.id]?.trim() || '0', 10) === q.answer;
      newResults[q.id] = isCorrect;
      if (!isCorrect) allCorrect = false;
    });

    setResults(newResults);
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (allCorrect || newAttempts >= 2) {
      setIsFinished(true);
    }
  };

  const reset = () => {
    setAnswers({});
    setAttempts(0);
    setIsFinished(false);
    setResults({});
  };

  const correctCount = Object.values(results).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
      >
        <div className="px-8 py-8 border-b border-slate-100 bg-white">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Математический тренажер</h1>
          <p className="text-slate-500 mt-2 text-lg">Вычисли значения выражений удобным способом.</p>
        </div>
        
        <div className="p-8 bg-slate-50/50">
          <div className="space-y-3">
            {QUESTIONS.map((q, index) => {
              const isCorrect = results[q.id];
              const hasBeenChecked = attempts > 0;
              
              let inputClassName = "w-24 text-center font-mono text-xl py-2 rounded-xl border-2 outline-none transition-all duration-200 ";
              
              if (!hasBeenChecked) {
                inputClassName += "border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 bg-white";
              } else if (isCorrect) {
                inputClassName += "border-emerald-500 bg-emerald-50 text-emerald-700";
              } else {
                inputClassName += "border-rose-500 bg-rose-50 text-rose-700";
              }

              return (
                <motion.div 
                  key={q.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center text-xl bg-white p-3 rounded-2xl shadow-sm border border-slate-100"
                >
                  <span className="w-10 text-slate-400 font-medium text-right pr-4">{index + 1}.</span>
                  <span className="w-56 font-mono tracking-tight text-slate-700">{q.text} =</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={answers[q.id] || ''}
                    onChange={(e) => handleInputChange(q.id, e.target.value)}
                    disabled={isFinished || (hasBeenChecked && isCorrect)}
                    className={inputClassName}
                    placeholder="?"
                  />
                  
                  <div className="ml-4 flex items-center min-w-[120px]">
                    {hasBeenChecked && isCorrect && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center text-emerald-600">
                        <CheckCircle2 className="w-6 h-6 mr-2" />
                        <span className="text-sm font-medium uppercase tracking-wider">Верно</span>
                      </motion.div>
                    )}
                    {hasBeenChecked && !isCorrect && isFinished && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center text-rose-600">
                        <XCircle className="w-6 h-6 mr-2" />
                        <span className="text-lg font-mono font-bold">{q.answer}</span>
                      </motion.div>
                    )}
                    {hasBeenChecked && !isCorrect && !isFinished && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center text-rose-500">
                        <XCircle className="w-6 h-6 mr-2" />
                        <span className="text-sm font-medium uppercase tracking-wider">Ошибка</span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-8">
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Попытки</span>
              <div className="flex gap-1.5">
                {[1, 2].map((attemptNum) => (
                  <div 
                    key={attemptNum}
                    className={`h-2.5 w-12 rounded-full transition-colors duration-300 ${
                      attempts >= attemptNum 
                        ? (attemptNum === 2 && !isFinished ? 'bg-rose-500' : 'bg-slate-300') 
                        : 'bg-indigo-500'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            {!isFinished ? (
              <button
                onClick={checkAnswers}
                className="flex items-center px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-medium rounded-2xl shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Check className="w-5 h-5 mr-2" />
                {attempts === 0 ? 'Проверить ответы' : 'Проверить еще раз'}
              </button>
            ) : (
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Результат</div>
                  <div className={`text-2xl font-bold ${correctCount === QUESTIONS.length ? 'text-emerald-600' : 'text-slate-800'}`}>
                    {correctCount} / {QUESTIONS.length}
                  </div>
                </div>
                <button
                  onClick={reset}
                  className="flex items-center px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-lg font-medium rounded-2xl shadow-lg shadow-slate-900/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Начать заново
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
