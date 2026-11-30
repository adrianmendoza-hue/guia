import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import {
  ANGLE_CLASSIFICATION_ITEMS,
  MATCHING_COLUMN_B,
  MATCHING_ITEMS,
  POLYGON_PROBLEMS,
} from '../data/exercises';
import { OAId } from '../types/guide';
import {
  ContextInclinationSVG,
  FreeAngleSVG,
  PolygonProblemSVG,
  ProtractorSVG,
  Q25ParallelDiagramSVG,
  Q27GiftBoxSVG,
} from './GeometryDiagrams';

export interface DevelopmentState {
  matching: Record<string, string>;
  angleClass: Record<string, 'lt90' | 'gt90' | undefined>;
  polygons: Record<string, string>;
  q25: { a: string; b: string; c: string; d: string };
  q26: { left: string; right: string };
  q27: { area: string; volume: string };
  checked: {
    q22: boolean;
    q23: boolean;
    q24: boolean;
    q25: boolean;
    q26: boolean;
    q27: boolean;
  };
}

interface DevelopmentItemsProps {
  activeOAFilter: OAId | 'ALL';
  state: DevelopmentState;
  setState: React.Dispatch<React.SetStateAction<DevelopmentState>>;
  showAnswerKey: boolean;
}

const Q25_SOLUTIONS = { a: 56, b: 124, c: 56, d: 124 };
const Q26_SOLUTIONS = { left: 140, right: 65 };
const Q27_SOLUTIONS = { area: 248, volume: 240 };

export const DevelopmentItems: React.FC<DevelopmentItemsProps> = ({
  activeOAFilter,
  state,
  setState,
  showAnswerKey,
}) => {
  const showItem22 = activeOAFilter === 'ALL' || activeOAFilter === 'OA20';
  const showItem23 = activeOAFilter === 'ALL' || activeOAFilter === 'OA20';
  const showItem24 = activeOAFilter === 'ALL' || activeOAFilter === 'OA17';
  const showItem25 = activeOAFilter === 'ALL' || activeOAFilter === 'OA16';
  const showItem26 = activeOAFilter === 'ALL' || activeOAFilter === 'OA20';
  const showItem27 =
    activeOAFilter === 'ALL' || activeOAFilter === 'OA18' || activeOAFilter === 'OA19';

  const hasAnyItemIII = showItem23 || showItem24 || showItem25 || showItem26 || showItem27;

  const parseNum = (val: string) => {
    const cleaned = val.replace(/[^\d.-]/g, '').trim();
    return cleaned === '' ? NaN : Number(cleaned);
  };

  return (
    <div className="space-y-8">
      {/* ÍTEM II: TÉRMINOS PAREADOS */}
      {showItem22 && (
        <section id="item-ii" className="space-y-4">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-xl font-bold text-slate-900">
              Ítem II: Términos Pareados
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Relaciona cada situación de la Columna A con el ángulo de inclinación aproximado de la Columna B.
            </p>
          </div>

          <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-clean-card print-break-inside-avoid">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-900 font-mono-math">Pregunta 22</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-blue-700">OA 20</span>
                <span aria-hidden="true">·</span>
                <span>Ángulos en el entorno</span>
              </div>
              <span className="text-xs text-slate-400 font-mono-math">4 ptos.</span>
            </div>

            <p className="text-sm font-medium text-slate-900 mb-4">
              Observa la inclinación respecto al suelo horizontal en cada imagen y escribe o selecciona el número de la Columna B que corresponda en la Columna A.
            </p>

            {/* 4 Context Illustrations */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {MATCHING_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="border border-slate-200 rounded-lg p-3 bg-slate-50/70 flex flex-col items-center text-center print-clean-card"
                >
                  <ContextInclinationSVG type={item.contextType} />
                  <span className="text-xs font-medium text-slate-700 mt-1">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Matching Table */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 space-y-2.5">
                <div className="text-xs font-semibold text-slate-500 pb-1 border-b border-slate-200">
                  Columna A
                </div>
                {MATCHING_ITEMS.map((item) => {
                  const val = state.matching[item.id] ?? '';
                  const isChecked = state.checked.q22 || showAnswerKey;
                  const isOk = Number(val) === item.correctOptionNumber;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-2.5 rounded-lg border border-slate-200 bg-white"
                    >
                      <select
                        aria-label={`Ángulo para ${item.label}`}
                        value={showAnswerKey && val === '' ? String(item.correctOptionNumber) : val}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            matching: { ...prev.matching, [item.id]: e.target.value },
                          }))
                        }
                        className="w-20 h-9 px-2 rounded-md border border-slate-300 bg-slate-50 text-sm font-bold text-center font-mono-math text-slate-900 focus:outline-2 focus:outline-blue-600"
                      >
                        <option value="">—</option>
                        {MATCHING_COLUMN_B.map((opt) => (
                          <option key={opt.number} value={String(opt.number)}>
                            {opt.number}
                          </option>
                        ))}
                      </select>
                      <span className="text-sm text-slate-800 flex-1">{item.label}</span>
                      {isChecked && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium shrink-0">
                          {isOk || (showAnswerKey && val === '') ? (
                            <span className="text-emerald-700 inline-flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" />
                              {item.angleDeg}°
                            </span>
                          ) : (
                            <span className="text-rose-700 inline-flex items-center gap-1">
                              <XCircle className="w-4 h-4" />
                              Era {item.correctOptionNumber} ({item.angleDeg}°)
                            </span>
                          )}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="md:col-span-5 space-y-2.5">
                <div className="text-xs font-semibold text-slate-500 pb-1 border-b border-slate-200">
                  Columna B
                </div>
                {MATCHING_COLUMN_B.map((opt) => (
                  <div
                    key={opt.number}
                    className="flex items-center gap-3 p-2.5 rounded-lg border border-slate-200 bg-slate-50/70"
                  >
                    <span className="w-7 h-7 rounded-md bg-white border border-slate-300 flex items-center justify-center text-xs font-bold font-mono-math text-slate-800">
                      {opt.number}
                    </span>
                    <span className="text-sm font-semibold font-mono-math text-slate-900">
                      {opt.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="no-print mt-4 flex items-center justify-end">
              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    checked: { ...prev.checked, q22: true },
                  }))
                }
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
              >
                Comprobar pareados
              </button>
            </div>
          </article>
        </section>
      )}

      {/* ÍTEM III: DESARROLLO Y RESOLUCIÓN DE PROBLEMAS */}
      {hasAnyItemIII && (
        <section id="item-iii" className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-xl font-bold text-slate-900">
              Ítem III: Desarrollo y Resolución de Problemas
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Resuelve paso a paso cada situación geométrica aplicando las propiedades estudiadas.
            </p>
          </div>

          {/* Question 23: < 90 or > 90 */}
          {showItem23 && (
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-clean-card print-break-inside-avoid">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900 font-mono-math">Pregunta 23</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-blue-700">OA 20</span>
                  <span aria-hidden="true">·</span>
                  <span>Estimación respecto a 90°</span>
                </div>
                <span className="text-xs text-slate-400 font-mono-math">3 ptos.</span>
              </div>

              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Marca si la medida de cada ángulo representado es menor que 90° o mayor que 90°.
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ANGLE_CLASSIFICATION_ITEMS.map((item) => {
                  const chosen = state.angleClass[item.id];
                  const isChecked = state.checked.q23 || showAnswerKey;
                  const effectiveChoice =
                    showAnswerKey && !chosen ? item.correct : chosen;
                  const isCorrect = chosen === item.correct;

                  return (
                    <div
                      key={item.id}
                      className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/50 flex items-center justify-between gap-3 print-clean-card"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 font-mono-math w-5">
                          {item.letter}.
                        </span>
                        <FreeAngleSVG
                          angleDeg={item.angleDeg}
                          rotationDeg={item.rotationDeg}
                          showLabels={false}
                          compact
                        />
                      </div>

                      <div className="flex flex-col gap-1.5 shrink-0">
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                angleClass: { ...prev.angleClass, [item.id]: 'lt90' },
                              }))
                            }
                            className={`px-2.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                              effectiveChoice === 'lt90'
                                ? 'bg-blue-700 border-blue-700 text-white'
                                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            Menor que 90°
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                angleClass: { ...prev.angleClass, [item.id]: 'gt90' },
                              }))
                            }
                            className={`px-2.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                              effectiveChoice === 'gt90'
                                ? 'bg-blue-700 border-blue-700 text-white'
                                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            Mayor que 90°
                          </button>
                        </div>

                        {isChecked && (
                          <div className="text-xs font-medium flex items-center justify-end gap-1">
                            {isCorrect || (showAnswerKey && !chosen) ? (
                              <span className="text-emerald-700 inline-flex items-center gap-1 font-mono-math">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Correcto ({item.angleDeg}°)
                              </span>
                            ) : (
                              <span className="text-rose-700 inline-flex items-center gap-1 font-mono-math">
                                <XCircle className="w-3.5 h-3.5" />
                                Mide {item.angleDeg}° (
                                {item.correct === 'lt90' ? '< 90°' : '> 90°'})
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="no-print mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      checked: { ...prev.checked, q23: true },
                    }))
                  }
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Comprobar estimaciones
                </button>
              </div>
            </article>
          )}

          {/* Question 24: Missing angles in triangles and quadrilateral */}
          {showItem24 && (
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-clean-card print-break-inside-avoid">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900 font-mono-math">Pregunta 24</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-blue-700">OA 17</span>
                  <span aria-hidden="true">·</span>
                  <span>Ángulos interiores en triángulos y cuadriláteros</span>
                </div>
                <span className="text-xs text-slate-400 font-mono-math">3 ptos.</span>
              </div>

              <h3 className="text-base font-semibold text-slate-900 mb-4">
                En cada figura, calcula la medida del ángulo que falta.
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {POLYGON_PROBLEMS.map((prob) => {
                  const val = state.polygons[prob.id] ?? '';
                  const numVal = parseNum(val);
                  const isChecked = state.checked.q24 || showAnswerKey;
                  const isOk = numVal === prob.correctValue;

                  return (
                    <div
                      key={prob.id}
                      className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 flex flex-col justify-between gap-3 print-clean-card"
                    >
                      <div>
                        <div className="text-xs font-semibold text-slate-600 mb-2">{prob.title}</div>
                        <PolygonProblemSVG type={prob.type} />
                      </div>

                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                          <span className="font-mono-math">{prob.variableName} =</span>
                          <input
                            type="text"
                            inputMode="numeric"
                            placeholder="___"
                            value={showAnswerKey && val === '' ? String(prob.correctValue) : val}
                            onChange={(e) =>
                              setState((prev) => ({
                                ...prev,
                                polygons: { ...prev.polygons, [prob.id]: e.target.value },
                              }))
                            }
                            className="w-20 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-sm font-mono-math text-slate-900 focus:outline-2 focus:outline-blue-600"
                          />
                          <span className="font-mono-math">°</span>
                        </label>

                        {isChecked && (
                          <div
                            className={`text-xs p-2 rounded-md border ${
                              isOk || (showAnswerKey && val === '')
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                                : 'bg-rose-50 border-rose-200 text-rose-900'
                            }`}
                          >
                            <div className="font-semibold mb-0.5 flex items-center gap-1">
                              {isOk || (showAnswerKey && val === '') ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>Correcto: {prob.correctValue}°</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-3.5 h-3.5 text-rose-600" />
                                  <span>Respuesta: {prob.correctValue}°</span>
                                </>
                              )}
                            </div>
                            <div className="text-slate-700">{prob.explanation}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="no-print mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      checked: { ...prev.checked, q24: true },
                    }))
                  }
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Comprobar ángulos
                </button>
              </div>
            </article>
          )}

          {/* Question 25: Parallel lines cut by transversal */}
          {showItem25 && (
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-clean-card print-break-inside-avoid">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900 font-mono-math">Pregunta 25</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-blue-700">OA 16</span>
                  <span aria-hidden="true">·</span>
                  <span>Rectas paralelas y transversal</span>
                </div>
                <span className="text-xs text-slate-400 font-mono-math">4 ptos.</span>
              </div>

              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Indica el valor de cada ángulo incógnito (a, b, c, d). Considera que L₁ // L₂.
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 bg-slate-50/70 border border-slate-100 rounded-lg p-3 print-clean-card">
                  <Q25ParallelDiagramSVG />
                </div>

                <div className="md:col-span-5 space-y-3">
                  {(['a', 'b', 'c', 'd'] as const).map((key) => {
                    const val = state.q25[key];
                    const num = parseNum(val);
                    const target = Q25_SOLUTIONS[key];
                    const isChecked = state.checked.q25 || showAnswerKey;
                    const isOk = num === target;

                    return (
                      <div key={key} className="flex items-center justify-between gap-3">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-900 font-mono-math">
                          <span className="w-6">{key} =</span>
                          <input
                            type="text"
                            inputMode="numeric"
                            placeholder="___"
                            value={showAnswerKey && val === '' ? String(target) : val}
                            onChange={(e) =>
                              setState((prev) => ({
                                ...prev,
                                q25: { ...prev.q25, [key]: e.target.value },
                              }))
                            }
                            className="w-24 px-3 py-1.5 rounded-md border border-slate-300 bg-white text-sm font-mono-math focus:outline-2 focus:outline-blue-600"
                          />
                          <span>°</span>
                        </label>

                        {isChecked && (
                          <span className="text-xs font-medium font-mono-math">
                            {isOk || (showAnswerKey && val === '') ? (
                              <span className="text-emerald-700 inline-flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4" />
                                {target}°
                              </span>
                            ) : (
                              <span className="text-rose-700 inline-flex items-center gap-1">
                                <XCircle className="w-4 h-4" />
                                Era {target}°
                              </span>
                            )}
                          </span>
                        )}
                      </div>
                    );
                  })}

                  {(state.checked.q25 || showAnswerKey) && (
                    <p className="text-xs text-slate-600 pt-2 border-t border-slate-200 leading-relaxed">
                      <strong>Explicación:</strong> a es suplementario con 124° (180° − 124° = 56°); b es opuesto por el vértice a 124° (124°); d es correspondiente a 124° (124°); y c es suplementario con d (56°).
                    </p>
                  )}
                </div>
              </div>

              <div className="no-print mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      checked: { ...prev.checked, q25: true },
                    }))
                  }
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Comprobar paralelas
                </button>
              </div>
            </article>
          )}

          {/* Question 26: Superimposed Protractors */}
          {showItem26 && (
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-clean-card print-break-inside-avoid">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900 font-mono-math">Pregunta 26</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-blue-700">OA 20</span>
                  <span aria-hidden="true">·</span>
                  <span>Lectura de transportador en ambos sentidos</span>
                </div>
                <span className="text-xs text-slate-400 font-mono-math">2 ptos.</span>
              </div>

              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Indica la medida exacta de cada ángulo superpuesto en los transportadores.
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Protractor: A at 0 right, B at 140 -> 140° */}
                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60 flex flex-col items-center gap-3 print-clean-card">
                  <ProtractorSVG rayADeg={0} rayBDeg={140} labelA="A" labelB="B" />
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-800">Medida:</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="___"
                      value={
                        showAnswerKey && state.q26.left === ''
                          ? String(Q26_SOLUTIONS.left)
                          : state.q26.left
                      }
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          q26: { ...prev.q26, left: e.target.value },
                        }))
                      }
                      className="w-20 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-sm font-mono-math focus:outline-2 focus:outline-blue-600"
                    />
                    <span className="font-mono-math text-sm font-bold">°</span>
                  </div>
                  {(state.checked.q26 || showAnswerKey) && (
                    <div className="text-xs font-medium">
                      {parseNum(state.q26.left) === Q26_SOLUTIONS.left ||
                      (showAnswerKey && state.q26.left === '') ? (
                        <span className="text-emerald-700 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Correcto: 140° (escala interior desde 0° derecha)
                        </span>
                      ) : (
                        <span className="text-rose-700 inline-flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" />
                          Mide 140° (parte en 0° de la derecha)
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Right Protractor: B at 180 (0° left), A at 115 (65° outer) -> 65° */}
                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/60 flex flex-col items-center gap-3 print-clean-card">
                  <ProtractorSVG rayADeg={115} rayBDeg={180} labelA="A" labelB="B" />
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-800">Medida:</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="___"
                      value={
                        showAnswerKey && state.q26.right === ''
                          ? String(Q26_SOLUTIONS.right)
                          : state.q26.right
                      }
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          q26: { ...prev.q26, right: e.target.value },
                        }))
                      }
                      className="w-20 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-sm font-mono-math focus:outline-2 focus:outline-blue-600"
                    />
                    <span className="font-mono-math text-sm font-bold">°</span>
                  </div>
                  {(state.checked.q26 || showAnswerKey) && (
                    <div className="text-xs font-medium">
                      {parseNum(state.q26.right) === Q26_SOLUTIONS.right ||
                      (showAnswerKey && state.q26.right === '') ? (
                        <span className="text-emerald-700 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Correcto: 65° (escala exterior desde 0° izquierda)
                        </span>
                      ) : (
                        <span className="text-rose-700 inline-flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" />
                          Mide 65° (parte en 0° de la izquierda, escala exterior)
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="no-print mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      checked: { ...prev.checked, q26: true },
                    }))
                  }
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Comprobar transportadores
                </button>
              </div>
            </article>
          )}

          {/* Question 27: Applied Area & Volume Problem */}
          {showItem27 && (
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-clean-card print-break-inside-avoid">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900 font-mono-math">Pregunta 27</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-blue-700">OA 18 y OA 19</span>
                  <span aria-hidden="true">·</span>
                  <span>Problema de aplicación: área y volumen</span>
                </div>
                <span className="text-xs text-slate-400 font-mono-math">2 ptos.</span>
              </div>

              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Una caja de regalo con forma de paralelepípedo mide 10 cm de largo, 6 cm de ancho y 4 cm de alto.
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 bg-slate-50/70 border border-slate-100 rounded-lg p-3 print-clean-card">
                  <Q27GiftBoxSVG />
                </div>

                <div className="md:col-span-7 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-1.5">
                      a) ¿Cuántos cm² de papel se necesitan como mínimo para forrar toda la caja (área total)?
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="___"
                        value={
                          showAnswerKey && state.q27.area === ''
                            ? String(Q27_SOLUTIONS.area)
                            : state.q27.area
                        }
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            q27: { ...prev.q27, area: e.target.value },
                          }))
                        }
                        className="w-28 px-3 py-1.5 rounded-md border border-slate-300 bg-white text-sm font-mono-math focus:outline-2 focus:outline-blue-600"
                      />
                      <span className="text-sm font-semibold font-mono-math text-slate-700">cm²</span>
                      {(state.checked.q27 || showAnswerKey) && (
                        <span className="text-xs font-medium ml-2">
                          {parseNum(state.q27.area) === Q27_SOLUTIONS.area ||
                          (showAnswerKey && state.q27.area === '') ? (
                            <span className="text-emerald-700 inline-flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" />
                              Correcto (248 cm²)
                            </span>
                          ) : (
                            <span className="text-rose-700 inline-flex items-center gap-1">
                              <XCircle className="w-4 h-4" />
                              2·(60 + 40 + 24) = 248 cm²
                            </span>
                          )}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-1.5">
                      b) ¿Cuál es el volumen total de la caja?
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="___"
                        value={
                          showAnswerKey && state.q27.volume === ''
                            ? String(Q27_SOLUTIONS.volume)
                            : state.q27.volume
                        }
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            q27: { ...prev.q27, volume: e.target.value },
                          }))
                        }
                        className="w-28 px-3 py-1.5 rounded-md border border-slate-300 bg-white text-sm font-mono-math focus:outline-2 focus:outline-blue-600"
                      />
                      <span className="text-sm font-semibold font-mono-math text-slate-700">cm³</span>
                      {(state.checked.q27 || showAnswerKey) && (
                        <span className="text-xs font-medium ml-2">
                          {parseNum(state.q27.volume) === Q27_SOLUTIONS.volume ||
                          (showAnswerKey && state.q27.volume === '') ? (
                            <span className="text-emerald-700 inline-flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" />
                              Correcto (240 cm³)
                            </span>
                          ) : (
                            <span className="text-rose-700 inline-flex items-center gap-1">
                              <XCircle className="w-4 h-4" />
                              10 × 6 × 4 = 240 cm³
                            </span>
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="no-print mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      checked: { ...prev.checked, q27: true },
                    }))
                  }
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Comprobar problema
                </button>
              </div>
            </article>
          )}
        </section>
      )}
    </div>
  );
};
