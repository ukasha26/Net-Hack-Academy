import React, { useState } from 'react';
import { CheckCircle2, XCircle, ArrowUp, ArrowDown } from 'lucide-react';
import { QuickCheckQuestion } from '../../types/academy';
import { useAcademyStore } from '../../store/useAcademyStore';

interface QuizCardProps {
  questions: QuickCheckQuestion[];
  onAllCorrect: () => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({ questions, onAllCorrect }) => {
  const theoryLang = useAcademyStore((s) => s.theoryLang);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [orderLists, setOrderLists] = useState<Record<string, string[]>>(() => {
    const init: Record<string, string[]> = {};
    questions.forEach((q) => {
      if (q.format === 'order') {
        init[q.id] = [...q.options];
      }
    });
    return init;
  });
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const moveOrderItem = (qId: string, idx: number, dir: -1 | 1) => {
    setOrderLists((prev) => {
      const list = [...(prev[qId] ?? [])];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, [qId]: list };
    });
  };

  const isQuestionCorrect = (q: QuickCheckQuestion): boolean => {
    if (q.format === 'order' && Array.isArray(q.correctAnswer)) {
      const current = orderLists[q.id] ?? [];
      return (
        current.length === q.correctAnswer.length &&
        current.every((val, i) => val === q.correctAnswer[i])
      );
    }
    return answers[q.id] === q.correctAnswer;
  };

  const handleCheck = (qId: string) => {
    const nextChecked = { ...checked, [qId]: true };
    setChecked(nextChecked);
    const allDone = questions.every((q) => nextChecked[q.id] && isQuestionCorrect(q));
    if (allDone) {
      onAllCorrect();
    }
  };

  return (
    <div className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-5">
      <div>
        <h3 className="font-display font-semibold text-base text-white">
          Quick Check ({questions.length} {questions.length === 1 ? 'Question' : 'Questions'})
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Test your mental model before unlocking the Recap Card.
        </p>
      </div>

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const isChecked = checked[q.id];
          const correct = isChecked && isQuestionCorrect(q);
          const formatLabel =
            q.format === 'predict'
              ? 'Predict the Outcome'
              : q.format === 'fix-diagram'
              ? 'Fix the Broken Setup'
              : q.format === 'order'
              ? 'Put in Correct Order'
              : 'Quick Decision';

          return (
            <div key={q.id} className="rounded-xl bg-[#0A0F1F] border border-white/10 p-4 space-y-3">
              <div className="text-xs font-mono text-[#00E5FF]">
                Check {qIdx + 1} · {formatLabel}
              </div>

              <div className="space-y-1">
                {(theoryLang === 'roman' || theoryLang === 'both') && (
                  <p className="text-sm font-medium text-white">{q.promptRoman}</p>
                )}
                {(theoryLang === 'english' || theoryLang === 'both') && (
                  <p className="text-xs text-slate-400">{q.promptEnglish}</p>
                )}
              </div>

              {q.format === 'order' ? (
                <div className="space-y-2">
                  {(orderLists[q.id] ?? q.options).map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#11182E] border border-white/10 text-xs font-mono text-slate-200"
                    >
                      <span>
                        {idx + 1}. {item}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveOrderItem(q.id, idx, -1)}
                          disabled={idx === 0}
                          className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                          aria-label="Move up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveOrderItem(q.id, idx, 1)}
                          disabled={idx === (orderLists[q.id] ?? q.options).length - 1}
                          className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                          aria-label="Move down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: opt }));
                          setChecked((prev) => ({ ...prev, [q.id]: false }));
                        }}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-white font-medium'
                            : 'bg-[#11182E] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => handleCheck(q.id)}
                  disabled={q.format !== 'order' && !answers[q.id]}
                  className="px-4 py-2 rounded-lg bg-[#00E5FF] text-[#0A0F1F] font-semibold text-xs hover:bg-[#33ECFF] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  Check Answer
                </button>
              </div>

              {isChecked && (
                <div
                  className={`rounded-lg p-3 border flex items-start gap-2.5 text-xs ${
                    correct
                      ? 'bg-[#39FF14]/10 border-[#39FF14]/40 text-slate-100'
                      : 'bg-[#FF4D6A]/10 border-[#FF4D6A]/40 text-slate-100'
                  }`}
                >
                  {correct ? (
                    <CheckCircle2 className="w-4 h-4 text-[#39FF14] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#FF4D6A] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <div className="font-semibold">
                      {correct ? 'Bilkul sahi! +XP earned' : 'Dobara sochein — hint dekhein:'}
                    </div>
                    <p>{q.explanationRoman}</p>
                    {theoryLang !== 'roman' && (
                      <p className="text-slate-300">{q.explanationEnglish}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
