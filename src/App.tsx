import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, Printer, RotateCcw } from 'lucide-react';
import { DevelopmentItems, DevelopmentState } from './components/DevelopmentItems';
import { MultipleChoiceItem } from './components/MultipleChoiceItem';
import { VisualLab } from './components/VisualLab';
import {
  ANGLE_CLASSIFICATION_ITEMS,
  MATCHING_ITEMS,
  MULTIPLE_CHOICE_QUESTIONS,
  OA_LIST,
  POLYGON_PROBLEMS,
} from './data/exercises';
import { OAId } from './types/guide';

const INITIAL_DEV_STATE: DevelopmentState = {
  matching: {},
  angleClass: {},
  polygons: {},
  q25: { a: '', b: '', c: '', d: '' },
  q26: { left: '', right: '' },
  q27: { area: '', volume: '' },
  checked: {
    q22: false,
    q23: false,
    q24: false,
    q25: false,
    q26: false,
    q27: false,
  },
};

export default function App() {
  const [studentName, setStudentName] = useState('');
  const [studentDate, setStudentDate] = useState('');
  const [activeOAFilter, setActiveOAFilter] = useState<OAId | 'ALL'>('ALL');
  const [mcAnswers, setMcAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [devState, setDevState] = useState<DevelopmentState>(INITIAL_DEV_STATE);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [hideHints, setHideHints] = useState(false);

  const filteredMC = useMemo(() => {
    if (activeOAFilter === 'ALL') return MULTIPLE_CHOICE_QUESTIONS;
    return MULTIPLE_CHOICE_QUESTIONS.filter((q) => q.oa === activeOAFilter);
  }, [activeOAFilter]);

  const handleSelectMC = (questionId: number, letter: 'A' | 'B' | 'C' | 'D') => {
    setMcAnswers((prev) => ({ ...prev, [questionId]: letter }));
  };

  const handleResetAll = () => {
    setMcAnswers({});
    setDevState(INITIAL_DEV_STATE);
    setShowAnswerKey(false);
  };

  const scoreSummary = useMemo(() => {
    let earned = 0;
    const total = 39;

    // Item I (21 pts)
    for (const q of MULTIPLE_CHOICE_QUESTIONS) {
      if (mcAnswers[q.id] === q.correctLetter) earned += 1;
    }

    // Item II (4 pts)
    if (devState.checked.q22) {
      for (const m of MATCHING_ITEMS) {
        if (Number(devState.matching[m.id]) === m.correctOptionNumber) earned += 1;
      }
    }

    // Item III Q23 (3 pts: 0.5 each)
    if (devState.checked.q23) {
      for (const item of ANGLE_CLASSIFICATION_ITEMS) {
        if (devState.angleClass[item.id] === item.correct) earned += 0.5;
      }
    }

    // Item III Q24 (3 pts)
    const parseNum = (s: string) => {
      const cleaned = s.replace(/[^\d.-]/g, '').trim();
      return cleaned === '' ? NaN : Number(cleaned);
    };
    if (devState.checked.q24) {
      for (const p of POLYGON_PROBLEMS) {
        if (parseNum(devState.polygons[p.id] ?? '') === p.correctValue) earned += 1;
      }
    }

    // Item III Q25 (4 pts)
    if (devState.checked.q25) {
      if (parseNum(devState.q25.a) === 56) earned += 1;
      if (parseNum(devState.q25.b) === 124) earned += 1;
      if (parseNum(devState.q25.c) === 56) earned += 1;
      if (parseNum(devState.q25.d) === 124) earned += 1;
    }

    // Item III Q26 (2 pts)
    if (devState.checked.q26) {
      if (parseNum(devState.q26.left) === 140) earned += 1;
      if (parseNum(devState.q26.right) === 65) earned += 1;
    }

    // Item III Q27 (2 pts)
    if (devState.checked.q27) {
      if (parseNum(devState.q27.area) === 248) earned += 1;
      if (parseNum(devState.q27.volume) === 240) earned += 1;
    }

    const mcAnsweredCount = Object.keys(mcAnswers).length;
    const pct = Math.round((earned / total) * 100);

    return { earned, total, mcAnsweredCount, pct };
  }, [mcAnswers, devState]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Matemáticas 6° Básico
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#objetivos"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Objetivos OA
            </a>
            <a
              href="#laboratorio"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Laboratorio
            </a>
            <a
              href="#item-i"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Ítem I
            </a>
            <a
              href="#item-ii"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Ítem II
            </a>
            <a
              href="#item-iii"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Ítem III
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir guía
            </button>
          </div>
        </div>
      </header>

      <main id="inicio" className="max-w-[1140px] mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero / Official Header Sheet */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 print-clean-card">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-blue-700">6° Básico A y B</span>
                <span aria-hidden="true">·</span>
                <span>Asignatura: Matemáticas</span>
                <span aria-hidden="true">·</span>
                <span>Geometría y Medición</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                Guía de Actividades de Refuerzo
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Ejercicios paralelos diseñados para reforzar exactamente los objetivos evaluados: medición y estimación con transportador (OA 20), ángulos entre rectas (OA 16), ángulos interiores en triángulos y cuadriláteros (OA 17), área de redes y cuerpos (OA 18) y volumen (OA 19).
              </p>
            </div>

            {/* Score & Puntaje Card */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 min-w-[240px] shrink-0 print-clean-card">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-xs text-slate-500">Puntaje ideal</div>
                  <div className="text-xl font-bold text-slate-900 font-mono-math mt-0.5">
                    {scoreSummary.total}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Logro actual</div>
                  <div className="text-xl font-bold text-blue-700 font-mono-math mt-0.5">
                    {scoreSummary.earned}
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-200">
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span>Progreso Selección Múltiple</span>
                  <span className="font-mono-math font-semibold">
                    {scoreSummary.mcAnsweredCount}/21
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-200"
                    style={{ width: `${Math.round((scoreSummary.mcAnsweredCount / 21) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Student Identification Row (useful on screen & print) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-200">
            <label className="flex items-center gap-3 text-sm">
              <span className="font-semibold text-slate-700 whitespace-nowrap">
                Nombre estudiante:
              </span>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Escribe tu nombre completo"
                className="flex-1 border-b border-slate-300 bg-transparent py-1 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
              />
            </label>
            <label className="flex items-center gap-3 text-sm">
              <span className="font-semibold text-slate-700 whitespace-nowrap">Fecha:</span>
              <input
                type="text"
                value={studentDate}
                onChange={(e) => setStudentDate(e.target.value)}
                placeholder="____ / ____ / 2026"
                className="flex-1 border-b border-slate-300 bg-transparent py-1 text-sm text-slate-900 font-mono-math focus:outline-none focus:border-blue-600"
              />
            </label>
          </div>
        </section>

        {/* OA Summary Table */}
        <section id="objetivos" className="bg-white border border-slate-200 rounded-xl p-6 print-clean-card">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Objetivos de Aprendizaje y Fórmulas Clave
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Resumen de referencia rápida antes de resolver los ejercicios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {OA_LIST.map((oa) => (
              <div
                key={oa.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 flex flex-col justify-between gap-2 print-clean-card"
              >
                <div>
                  <div className="text-xs font-bold text-blue-700">{oa.code}</div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">
                    {oa.shortTitle}
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {oa.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-200 text-[11px] font-medium text-slate-800 font-mono-math">
                  {oa.keyFormula}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Visual Lab */}
        <VisualLab />

        {/* Workspace Toolbar: OA Filter & Study Controls */}
        <div className="no-print bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveOAFilter('ALL')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeOAFilter === 'ALL'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Todos los OA (27)
            </button>
            {OA_LIST.map((oa) => (
              <button
                key={oa.id}
                type="button"
                onClick={() => setActiveOAFilter(oa.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeOAFilter === oa.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {oa.code}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHideHints((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              {hideHints ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {hideHints ? 'Mostrar pistas' : 'Modo prueba (sin pistas)'}
            </button>

            <button
              type="button"
              onClick={() => setShowAnswerKey((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                showAnswerKey
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {showAnswerKey ? 'Ocultar solucionario' : 'Ver solucionario'}
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar guía
            </button>
          </div>
        </div>

        {/* ÍTEM I: SELECCIÓN MÚLTIPLE */}
        {filteredMC.length > 0 && (
          <section id="item-i" className="space-y-5">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-xl font-bold text-slate-900">
                Ítem I: Selección Múltiple
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Lee atentamente cada pregunta, analiza la figura geométrica y selecciona la alternativa correcta.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredMC.map((q) => (
                <MultipleChoiceItem
                  key={q.id}
                  question={q}
                  selectedLetter={mcAnswers[q.id]}
                  onSelect={handleSelectMC}
                  showAnswerKey={showAnswerKey}
                  hideHints={hideHints}
                />
              ))}
            </div>
          </section>
        )}

        {/* ÍTEM II & III */}
        <DevelopmentItems
          activeOAFilter={activeOAFilter}
          state={devState}
          setState={setDevState}
          showAnswerKey={showAnswerKey}
        />

        <footer className="pt-6 pb-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>Guía de Refuerzo · Matemáticas 6° Básico (OA 16, OA 17, OA 18, OA 19 y OA 20)</span>
          <span>Revisa tus cálculos antes de entregar o imprimir.</span>
        </footer>
      </main>
    </div>
  );
}
