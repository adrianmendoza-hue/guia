import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ProtractorSVG } from './GeometryDiagrams';

type LabTab = 'protractor' | 'lines' | 'polygons' | 'solids';

export const VisualLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('protractor');

  // Tab 1: Protractor state
  const [rayA, setRayA] = useState(20);
  const [rayB, setRayB] = useState(110);
  const measuredAngle = Math.abs(rayB - rayA);
  const angleClass =
    measuredAngle === 0
      ? 'Nulo (0°)'
      : measuredAngle < 90
      ? 'Agudo (< 90°)'
      : measuredAngle === 90
      ? 'Recto (= 90°)'
      : measuredAngle < 180
      ? 'Obtuso (> 90°)'
      : 'Llano (= 180°)';

  // Tab 2: Lines & angles state
  const [lineMode, setLineMode] = useState<'vertical' | 'complementary' | 'parallel'>('vertical');
  const [baseAngle, setBaseAngle] = useState(55);

  // Tab 3: Triangles & Quadrilaterals state
  const [polyMode, setPolyMode] = useState<'triangle' | 'quad'>('triangle');
  const [ang1, setAng1] = useState(55);
  const [ang2, setAng2] = useState(65);
  const [ang3, setAng3] = useState(110);
  const triAng3 = Math.max(10, 180 - ang1 - ang2);
  const quadAng4 = Math.max(10, 360 - 90 - ang2 - ang3);

  // Tab 4: Solids (Area & Volume)
  const [length, setLength] = useState(4);
  const [width, setWidth] = useState(3);
  const [height, setHeight] = useState(3);
  const areaTopBottom = 2 * length * width;
  const areaFrontBack = 2 * length * height;
  const areaSides = 2 * width * height;
  const totalArea = areaTopBottom + areaFrontBack + areaSides;
  const volume = length * width * height;
  const isCube = length === width && width === height;

  return (
    <section
      id="laboratorio"
      className="no-print bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="px-6 py-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-700">
            Exploración interactiva · OA 16 al OA 20
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5">
            Laboratorio Visual de Geometría
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab('protractor')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'protractor'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Transportador (OA 20)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('lines')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'lines'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Rectas y Ángulos (OA 16)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('polygons')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'polygons'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Triángulos 180°/360° (OA 17)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('solids')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'solids'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Redes, Área y Volumen (OA 18–19)
          </button>
        </div>
      </div>

      {/* Two-zone sandbox: 65% Stage / 35% Control & Concept Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Visual Stage */}
        <div className="lg:col-span-7 p-6 bg-slate-50/70 border-b lg:border-b-0 lg:border-r border-slate-200 flex items-center justify-center min-h-[290px]">
          {activeTab === 'protractor' && (
            <div className="w-full flex flex-col items-center">
              <ProtractorSVG rayADeg={rayA} rayBDeg={rayB} labelA="A" labelB="B" />
              <p className="text-xs text-slate-500 mt-2 text-center">
                Mueve los deslizadores para comprobar cómo medir ángulos que parten en 0° o superpuestos.
              </p>
            </div>
          )}

          {activeTab === 'lines' && (
            <div className="w-full flex flex-col items-center">
              {lineMode === 'vertical' && (
                <svg viewBox="0 0 320 190" className="w-full max-w-[320px]">
                  {(() => {
                    const rad = (baseAngle * Math.PI) / 180;
                    const dx = 105 * Math.cos(rad);
                    const dy = 105 * Math.sin(rad);
                    const cx = 160;
                    const cy = 95;
                    return (
                      <>
                        <line x1={cx - 120} y1={cy} x2={cx + 120} y2={cy} stroke="#0F172A" strokeWidth="2.2" />
                        <line x1={cx - dx} y1={cy + dy} x2={cx + dx} y2={cy - dy} stroke="#1D4ED8" strokeWidth="2.2" />
                        <circle cx={cx} cy={cy} r="3.5" fill="#0F172A" />
                        <text x={cx + 46} y={cy - 14} fontSize="13" fontWeight="700" fill="#1D4ED8" className="font-mono-math">
                          {baseAngle}°
                        </text>
                        <text x={cx - 64} y={cy + 22} fontSize="13" fontWeight="700" fill="#1D4ED8" className="font-mono-math">
                          {baseAngle}°
                        </text>
                        <text x={cx - 28} y={cy - 32} fontSize="12" fontWeight="600" fill="#475569" className="font-mono-math">
                          {180 - baseAngle}°
                        </text>
                        <text x={cx + 12} y={cy + 42} fontSize="12" fontWeight="600" fill="#475569" className="font-mono-math">
                          {180 - baseAngle}°
                        </text>
                      </>
                    );
                  })()}
                </svg>
              )}

              {lineMode === 'complementary' && (
                <svg viewBox="0 0 300 190" className="w-full max-w-[300px]">
                  {(() => {
                    const clamped = Math.min(80, Math.max(10, baseAngle));
                    const rad = (clamped * Math.PI) / 180;
                    const cx = 85;
                    const cy = 155;
                    const len = 120;
                    return (
                      <>
                        <line x1={cx} y1={cy} x2={cx} y2={cy - len} stroke="#0F172A" strokeWidth="2.2" />
                        <line x1={cx} y1={cy} x2={cx + len + 25} y2={cy} stroke="#0F172A" strokeWidth="2.2" />
                        <line
                          x1={cx}
                          y1={cy}
                          x2={cx + len * Math.cos(rad)}
                          y2={cy - len * Math.sin(rad)}
                          stroke="#1D4ED8"
                          strokeWidth="2.2"
                        />
                        <polyline points={`${cx},${cy - 16} ${cx + 16},${cy - 16} ${cx + 16},${cy}`} fill="none" stroke="#64748B" strokeWidth="1.2" />
                        <text x={cx + 68} y={cy - 14} fontSize="13" fontWeight="700" fill="#1D4ED8" className="font-mono-math">
                          {clamped}°
                        </text>
                        <text x={cx + 22} y={cy - 68} fontSize="13" fontWeight="700" fill="#059669" className="font-mono-math">
                          {90 - clamped}°
                        </text>
                      </>
                    );
                  })()}
                </svg>
              )}

              {lineMode === 'parallel' && (
                <svg viewBox="0 0 320 190" className="w-full max-w-[320px]">
                  {(() => {
                    const clamped = Math.min(80, Math.max(30, baseAngle));
                    const rad = (clamped * Math.PI) / 180;
                    const slopeOffset = 55 / Math.tan(rad);
                    return (
                      <>
                        <line x1="40" y1="62" x2="280" y2="62" stroke="#0F172A" strokeWidth="2" />
                        <line x1="40" y1="128" x2="280" y2="128" stroke="#0F172A" strokeWidth="2" />
                        <line
                          x1={160 - slopeOffset * 1.45}
                          y1="175"
                          x2={160 + slopeOffset * 1.45}
                          y2="15"
                          stroke="#1D4ED8"
                          strokeWidth="2.2"
                        />
                        <text x="288" y="66" fontSize="11" fontWeight="700" fill="#0F172A">L₁</text>
                        <text x="288" y="132" fontSize="11" fontWeight="700" fill="#0F172A">L₂</text>
                        <text x={182 + slopeOffset * 0.4} y="52" fontSize="12" fontWeight="700" fill="#1D4ED8" className="font-mono-math">
                          {clamped}°
                        </text>
                        <text x={182 - slopeOffset * 0.45} y="118" fontSize="12" fontWeight="700" fill="#1D4ED8" className="font-mono-math">
                          {clamped}°
                        </text>
                        <text x={112 - slopeOffset * 0.4} y="118" fontSize="12" fontWeight="700" fill="#DC2626" className="font-mono-math">
                          {180 - clamped}°
                        </text>
                      </>
                    );
                  })()}
                </svg>
              )}
            </div>
          )}

          {activeTab === 'polygons' && (
            <div className="w-full flex flex-col items-center">
              {polyMode === 'triangle' ? (
                <svg viewBox="0 0 300 185" className="w-full max-w-[300px]">
                  {(() => {
                    // Compute dynamic triangle vertex C from ang1 (at A=50,150) and ang2 (at B=250,150)
                    const r1 = (ang1 * Math.PI) / 180;
                    const r2 = (ang2 * Math.PI) / 180;
                    const base = 200;
                    const t1 = Math.tan(r1);
                    const t2 = Math.tan(r2);
                    const xRel = (base * t2) / (t1 + t2);
                    const yHeight = Math.min(125, xRel * t1);
                    const cx = 50 + xRel;
                    const cy = 150 - yHeight;
                    return (
                      <>
                        <polygon points={`50,150 250,150 ${cx},${cy}`} fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
                        <text x="68" y="142" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">
                          {ang1}°
                        </text>
                        <text x="215" y="142" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">
                          {ang2}°
                        </text>
                        <text x={cx} y={cy + 24} textAnchor="middle" fontSize="12" fontWeight="700" fill="#DC2626" className="font-mono-math">
                          {triAng3}°
                        </text>
                      </>
                    );
                  })()}
                </svg>
              ) : (
                <svg viewBox="0 0 300 185" className="w-full max-w-[300px]">
                  <polygon points="55,148 55,42 185,35 245,148" fill="#ECFDF5" stroke="#047857" strokeWidth="2" />
                  <line x1="55" y1="148" x2="185" y2="35" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="5 4" />
                  <polyline points="55,56 69,56 69,42" fill="none" stroke="#047857" strokeWidth="1.3" />
                  <text x="74" y="60" fontSize="11" fontWeight="700" fill="#0F172A" className="font-mono-math">90°</text>
                  <text x="78" y="138" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">{ang2}°</text>
                  <text x="168" y="57" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">{ang3}°</text>
                  <text x="206" y="138" fontSize="12" fontWeight="700" fill="#DC2626" className="font-mono-math">{quadAng4}°</text>
                </svg>
              )}
            </div>
          )}

          {activeTab === 'solids' && (
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              {/* 3D isometric box scaled cleanly */}
              <div className="flex flex-col items-center">
                <span className="text-xs font-medium text-slate-500 mb-1">Cuerpo 3D</span>
                <svg viewBox="0 0 190 160" className="w-full max-w-[180px]">
                  {(() => {
                    const sc = 13;
                    const w = length * sc;
                    const h = height * sc;
                    const dX = width * 7;
                    const dY = -width * 5;
                    const ox = 25;
                    const oy = 135 - h;
                    return (
                      <>
                        <polygon
                          points={`${ox},${oy} ${ox + w},${oy} ${ox + w},${oy + h} ${ox},${oy + h}`}
                          fill="#EFF6FF"
                          stroke="#1D4ED8"
                          strokeWidth="1.6"
                        />
                        <polygon
                          points={`${ox},${oy} ${ox + dX},${oy + dY} ${ox + w + dX},${oy + dY} ${ox + w},${oy}`}
                          fill="#DBEAFE"
                          stroke="#1D4ED8"
                          strokeWidth="1.6"
                        />
                        <polygon
                          points={`${ox + w},${oy} ${ox + w + dX},${oy + dY} ${ox + w + dX},${oy + h + dY} ${ox + w},${oy + h}`}
                          fill="#BFDBFE"
                          stroke="#1D4ED8"
                          strokeWidth="1.6"
                        />
                        <text x={ox + w / 2} y={oy + h + 14} textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F172A" className="font-mono-math">
                          {length} cm
                        </text>
                      </>
                    );
                  })()}
                </svg>
              </div>

              {/* 2D unfolded net */}
              <div className="flex flex-col items-center">
                <span className="text-xs font-medium text-slate-500 mb-1">Red desplegada (6 caras)</span>
                <svg viewBox="0 0 210 160" className="w-full max-w-[195px]">
                  {(() => {
                    const sc = 9;
                    const l = length * sc;
                    const w = width * sc;
                    const h = height * sc;
                    const x0 = 52;
                    const y0 = 62;
                    return (
                      <>
                        {/* Top flap (l x w) */}
                        <rect x={x0} y={y0 - w} width={l} height={w} fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
                        {/* Front (l x h) */}
                        <rect x={x0} y={y0} width={l} height={h} fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
                        {/* Bottom flap (l x w) */}
                        <rect x={x0} y={y0 + h} width={l} height={w} fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
                        {/* Left (w x h) */}
                        <rect x={x0 - w} y={y0} width={w} height={h} fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
                        {/* Right (w x h) */}
                        <rect x={x0 + l} y={y0} width={w} height={h} fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
                        {/* Back (l x h) */}
                        <rect x={x0 + l + w} y={y0} width={l} height={h} fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
                      </>
                    );
                  })()}
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Right: Controls & Equations */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5">
          {activeTab === 'protractor' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">Control de rayos</h3>
                <button
                  type="button"
                  onClick={() => {
                    setRayA(20);
                    setRayB(110);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reiniciar
                </button>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Posición Rayo A</span>
                  <span className="font-mono-math">{rayA}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={180}
                  step={5}
                  value={rayA}
                  onChange={(e) => setRayA(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Posición Rayo B</span>
                  <span className="font-mono-math">{rayB}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={180}
                  step={5}
                  value={rayB}
                  onChange={(e) => setRayB(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs text-slate-500">Cálculo de abertura</div>
                <div className="text-base font-bold text-slate-900 font-mono-math">
                  |{rayB}° − {rayA}°| = {measuredAngle}°
                </div>
                <div className="text-xs font-medium text-blue-700">
                  Clasificación: {angleClass}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'lines' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'vertical', label: 'Opuestos por el vértice' },
                  { id: 'complementary', label: 'Complementarios' },
                  { id: 'parallel', label: 'Paralelas + transversal' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setLineMode(m.id as typeof lineMode)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      lineMode === m.id
                        ? 'bg-blue-50 border-blue-200 text-blue-800'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Ángulo principal α</span>
                  <span className="font-mono-math">{baseAngle}°</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={75}
                  step={1}
                  value={baseAngle}
                  onChange={(e) => setBaseAngle(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1 text-xs text-slate-700">
                {lineMode === 'vertical' && (
                  <>
                    <div className="font-semibold text-slate-900">Regla clave</div>
                    <div>
                      Los ángulos opuestos por el vértice son iguales (<span className="font-mono-math font-semibold">{baseAngle}° = {baseAngle}°</span>). Los adyacentes suman <span className="font-mono-math">180°</span> (<span className="font-mono-math">{baseAngle}° + {180 - baseAngle}° = 180°</span>).
                    </div>
                  </>
                )}
                {lineMode === 'complementary' && (
                  <>
                    <div className="font-semibold text-slate-900">Ángulos complementarios</div>
                    <div>
                      Siempre forman un ángulo recto: <span className="font-mono-math font-semibold">{Math.min(80, Math.max(10, baseAngle))}° + {90 - Math.min(80, Math.max(10, baseAngle))}° = 90°</span>.
                    </div>
                  </>
                )}
                {lineMode === 'parallel' && (
                  <>
                    <div className="font-semibold text-slate-900">Rectas paralelas (L₁ // L₂)</div>
                    <div>
                      Los ángulos correspondientes y alternos internos miden lo mismo (<span className="font-mono-math font-semibold">{Math.min(80, Math.max(30, baseAngle))}°</span>). Los conjugados suman <span className="font-mono-math">180°</span> (<span className="font-mono-math">{180 - Math.min(80, Math.max(30, baseAngle))}°</span>).
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {activeTab === 'polygons' && (
            <div className="space-y-4">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setPolyMode('triangle')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                    polyMode === 'triangle'
                      ? 'bg-blue-50 border-blue-200 text-blue-800'
                      : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  Triángulo (180°)
                </button>
                <button
                  type="button"
                  onClick={() => setPolyMode('quad')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                    polyMode === 'quad'
                      ? 'bg-blue-50 border-blue-200 text-blue-800'
                      : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  Cuadrilátero (360°)
                </button>
              </div>

              {polyMode === 'triangle' ? (
                <>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                      <span>Ángulo izquierdo</span>
                      <span className="font-mono-math">{ang1}°</span>
                    </div>
                    <input
                      type="range"
                      min={25}
                      max={85}
                      value={ang1}
                      onChange={(e) => setAng1(Number(e.target.value))}
                      className="w-full accent-blue-600 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                      <span>Ángulo derecho</span>
                      <span className="font-mono-math">{ang2}°</span>
                    </div>
                    <input
                      type="range"
                      min={25}
                      max={85}
                      value={ang2}
                      onChange={(e) => setAng2(Number(e.target.value))}
                      className="w-full accent-blue-600 cursor-pointer"
                    />
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <div className="text-slate-500 mb-1">Suma de ángulos interiores</div>
                    <div className="text-sm font-bold text-slate-900 font-mono-math">
                      {ang1}° + {ang2}° + {triAng3}° = 180°
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                      <span>Ángulo inferior izquierdo</span>
                      <span className="font-mono-math">{ang2}°</span>
                    </div>
                    <input
                      type="range"
                      min={60}
                      max={105}
                      value={ang2}
                      onChange={(e) => setAng2(Number(e.target.value))}
                      className="w-full accent-blue-600 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                      <span>Ángulo superior derecho</span>
                      <span className="font-mono-math">{ang3}°</span>
                    </div>
                    <input
                      type="range"
                      min={80}
                      max={135}
                      value={ang3}
                      onChange={(e) => setAng3(Number(e.target.value))}
                      className="w-full accent-blue-600 cursor-pointer"
                    />
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <div className="text-slate-500">Dividido en 2 triángulos (180° + 180°)</div>
                    <div className="text-sm font-bold text-slate-900 font-mono-math">
                      90° + {ang2}° + {ang3}° + {quadAng4}° = 360°
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'solids' && (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-0.5">
                  <span>Largo</span>
                  <span className="font-mono-math">{length} cm</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={7}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-0.5">
                  <span>Ancho</span>
                  <span className="font-mono-math">{width} cm</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={5}
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-0.5">
                  <span>Alto</span>
                  <span className="font-mono-math">{height} cm</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={5}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <div className="font-semibold text-slate-900">
                  {isCube ? `Cubo de arista ${length} cm` : 'Paralelepípedo'}
                </div>
                <div className="text-slate-700 font-mono-math">
                  Área = {areaTopBottom} + {areaFrontBack} + {areaSides} ={' '}
                  <span className="font-bold text-blue-700">{totalArea} cm²</span>
                </div>
                <div className="text-slate-700 font-mono-math">
                  Volumen = {length} × {width} × {height} ={' '}
                  <span className="font-bold text-emerald-700">{volume} cm³</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
