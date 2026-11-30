import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { OA_MAP } from '../data/exercises';
import { MultipleChoiceQuestion } from '../types/guide';
import { QuestionDiagram } from './GeometryDiagrams';

interface MultipleChoiceItemProps {
  question: MultipleChoiceQuestion;
  selectedLetter?: 'A' | 'B' | 'C' | 'D';
  onSelect: (questionId: number, letter: 'A' | 'B' | 'C' | 'D') => void;
  showAnswerKey: boolean;
  hideHints: boolean;
}

export const MultipleChoiceItem: React.FC<MultipleChoiceItemProps> = ({
  question,
  selectedLetter,
  onSelect,
  showAnswerKey,
  hideHints,
}) => {
  const [showHint, setShowHint] = useState(false);
  const oa = OA_MAP[question.oa];
  const isAnswered = selectedLetter !== undefined;
  const isCorrect = selectedLetter === question.correctLetter;
  const revealExplanation = showAnswerKey || isAnswered;

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-clean-card print-break-inside-avoid">
      {/* Unboxed header metadata (Zero-Pill discipline) */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-900 font-mono-math">
            Pregunta {String(question.id).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-blue-700">{oa.code}</span>
          <span aria-hidden="true">·</span>
          <span>{oa.shortTitle}</span>
        </div>

        <div className="flex items-center gap-3">
          {!hideHints && !showAnswerKey && (
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="no-print inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {showHint ? 'Ocultar pista' : 'Ver pista'}
            </button>
          )}
          <span className="text-xs text-slate-400 font-mono-math">1 pto.</span>
        </div>
      </div>

      {/* Question Prompt */}
      <h3 className="text-base font-semibold text-slate-900 leading-snug mb-4">
        {question.prompt}
      </h3>

      {/* Optional Hint */}
      {showHint && !hideHints && (
        <div className="no-print mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
          <span className="font-semibold">Pista: </span>
          {question.hint}
        </div>
      )}

      {/* Diagram Area */}
      <div className="my-4 py-3 px-2 bg-slate-50/70 border border-slate-100 rounded-lg flex items-center justify-center print-clean-card">
        <QuestionDiagram id={question.diagram} />
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
        {question.options.map((opt) => {
          const isSelected = selectedLetter === opt.letter;
          const isRightOption = opt.letter === question.correctLetter;

          let optionStyle =
            'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
          if (showAnswerKey && isRightOption) {
            optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
          } else if (isAnswered) {
            if (isSelected && isCorrect) {
              optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
            } else if (isSelected && !isCorrect) {
              optionStyle = 'bg-rose-50 border-rose-400 text-rose-950';
            } else if (isRightOption) {
              optionStyle = 'bg-emerald-50/60 border-emerald-300 text-emerald-900';
            } else {
              optionStyle = 'bg-slate-50/50 border-slate-200 text-slate-500';
            }
          }

          return (
            <button
              key={opt.letter}
              type="button"
              onClick={() => onSelect(question.id, opt.letter)}
              className={`flex items-center gap-3 px-3.5 py-2.5 min-h-[44px] rounded-lg border text-left text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${optionStyle}`}
            >
              <span
                className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 font-mono-math ${
                  isSelected || (showAnswerKey && isRightOption)
                    ? 'border-current bg-white/80'
                    : 'border-slate-300 text-slate-600 bg-slate-50'
                }`}
              >
                {opt.letter}
              </span>
              <span className="flex-1 font-mono-math">{opt.label}</span>
              {isAnswered && isSelected && isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              {isAnswered && isSelected && !isCorrect && (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              {showAnswerKey && !isSelected && isRightOption && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback & Worked Explanation */}
      {revealExplanation && (
        <div
          className={`mt-4 p-3.5 rounded-lg border text-xs leading-relaxed ${
            isAnswered && !isCorrect && !showAnswerKey
              ? 'bg-rose-50/70 border-rose-200 text-rose-950'
              : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
          }`}
        >
          <div className="flex items-center gap-1.5 font-semibold mb-1">
            {isAnswered && !isCorrect && !showAnswerKey ? (
              <>
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Respuesta incorrecta · Alternativa correcta: {question.correctLetter}</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {showAnswerKey && !isAnswered
                    ? `Pauta · Alternativa correcta: ${question.correctLetter}`
                    : 'Correcto'}
                </span>
              </>
            )}
          </div>
          <p className="text-slate-700">{question.explanation}</p>
        </div>
      )}
    </article>
  );
};
