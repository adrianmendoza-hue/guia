import React from 'react';
import { DiagramId } from '../types/guide';

interface ProtractorProps {
  rayADeg: number; // Standard math angle: 0° = right, 90° = up, 180° = left
  rayBDeg: number;
  labelA?: string;
  labelB?: string;
  showArc?: boolean;
  arcColor?: string;
}

export const ProtractorSVG: React.FC<ProtractorProps> = ({
  rayADeg,
  rayBDeg,
  labelA = 'A',
  labelB = 'B',
  showArc = true,
  arcColor = '#2563EB',
}) => {
  const cx = 200;
  const cy = 178;
  const R = 136;

  const toXY = (deg: number, r: number) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy - r * Math.sin(rad),
    };
  };

  const minDeg = Math.min(rayADeg, rayBDeg);
  const maxDeg = Math.max(rayADeg, rayBDeg);
  const arcStart = toXY(minDeg, 42);
  const arcEnd = toXY(maxDeg, 42);
  const largeArc = maxDeg - minDeg > 180 ? 1 : 0;

  const rayAEnd = toXY(rayADeg, R + 22);
  const rayBEnd = toXY(rayBDeg, R + 22);
  const rayALabelPos = toXY(rayADeg, R + 33);
  const rayBLabelPos = toXY(rayBDeg, R + 33);

  const ticks = [];
  for (let d = 0; d <= 180; d += 5) {
    const isMajor = d % 10 === 0;
    const innerR = isMajor ? R - 13 : R - 7;
    const p1 = toXY(d, R);
    const p2 = toXY(d, innerR);
    const outerTextPos = toXY(d, R - 23);
    const innerTextPos = toXY(d, R - 40);

    ticks.push(
      <g key={d}>
        <line
          x1={p1.x}
          y1={p1.y}
          x2={p2.x}
          y2={p2.y}
          stroke="#334155"
          strokeWidth={isMajor ? 1.2 : 0.7}
        />
        {isMajor && (
          <>
            <text
              x={outerTextPos.x}
              y={outerTextPos.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="8.5"
              fontWeight="600"
              fill="#0F172A"
              className="font-mono-math"
            >
              {180 - d}
            </text>
            {d > 0 && d < 180 && (
              <text
                x={innerTextPos.x}
                y={innerTextPos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="7.5"
                fill="#475569"
                className="font-mono-math"
              >
                {d}
              </text>
            )}
          </>
        )}
      </g>
    );
  }

  return (
    <svg viewBox="0 0 400 205" className="w-full max-w-[360px] mx-auto select-none">
      <defs>
        <marker
          id="arrow-ray"
          markerWidth="7"
          markerHeight="7"
          refX="5.5"
          refY="3.5"
          orient="auto"
        >
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#0F172A" />
        </marker>
      </defs>

      {/* Protractor body */}
      <path
        d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z`}
        fill="#F8FAFC"
        stroke="#64748B"
        strokeWidth="1.4"
      />
      {/* Inner cutout arc */}
      <path
        d={`M ${cx - (R - 54)} ${cy} A ${R - 54} ${R - 54} 0 0 1 ${cx + (R - 54)} ${cy}`}
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="1"
      />
      {/* Base horizontal line */}
      <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke="#475569" strokeWidth="1.2" />
      <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 6} stroke="#475569" strokeWidth="1.1" />

      {ticks}

      {/* Highlighted sector */}
      {showArc && maxDeg > minDeg && (
        <path
          d={`M ${cx} ${cy} L ${arcStart.x} ${arcStart.y} A 42 42 0 ${largeArc} 0 ${arcEnd.x} ${arcEnd.y} Z`}
          fill={arcColor}
          fillOpacity="0.14"
        />
      )}
      {showArc && maxDeg > minDeg && (
        <path
          d={`M ${arcStart.x} ${arcStart.y} A 42 42 0 ${largeArc} 0 ${arcEnd.x} ${arcEnd.y}`}
          fill="none"
          stroke={arcColor}
          strokeWidth="2"
        />
      )}

      {/* Rays */}
      <line
        x1={cx}
        y1={cy}
        x2={rayAEnd.x}
        y2={rayAEnd.y}
        stroke="#0F172A"
        strokeWidth="2.2"
        markerEnd="url(#arrow-ray)"
      />
      <line
        x1={cx}
        y1={cy}
        x2={rayBEnd.x}
        y2={rayBEnd.y}
        stroke="#0F172A"
        strokeWidth="2.2"
        markerEnd="url(#arrow-ray)"
      />

      {/* Vertex */}
      <circle cx={cx} cy={cy} r="3.5" fill="#0F172A" />
      <text x={cx} y={cy + 14} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
        O
      </text>

      {/* Ray labels */}
      <text
        x={rayALabelPos.x}
        y={rayALabelPos.y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="12"
        fontWeight="700"
        fill="#0F172A"
      >
        {labelA}
      </text>
      <text
        x={rayBLabelPos.x}
        y={rayBLabelPos.y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="12"
        fontWeight="700"
        fill="#0F172A"
      >
        {labelB}
      </text>
    </svg>
  );
};

interface FreeAngleProps {
  angleDeg: number;
  rotationDeg?: number;
  showLabels?: boolean;
  compact?: boolean;
  arcFill?: boolean;
}

export const FreeAngleSVG: React.FC<FreeAngleProps> = ({
  angleDeg,
  rotationDeg = 0,
  showLabels = true,
  compact = false,
  arcFill = true,
}) => {
  const cx = compact ? 95 : 140;
  const cy = compact ? 75 : 112;
  const len = compact ? 62 : 90;
  const arcR = compact ? 20 : 28;

  const r1 = (rotationDeg * Math.PI) / 180;
  const r2 = ((rotationDeg + angleDeg) * Math.PI) / 180;

  const p1 = { x: cx + len * Math.cos(r1), y: cy - len * Math.sin(r1) };
  const p2 = { x: cx + len * Math.cos(r2), y: cy - len * Math.sin(r2) };
  const a1 = { x: cx + arcR * Math.cos(r1), y: cy - arcR * Math.sin(r1) };
  const a2 = { x: cx + arcR * Math.cos(r2), y: cy - arcR * Math.sin(r2) };
  const largeArc = angleDeg > 180 ? 1 : 0;

  return (
    <svg
      viewBox={compact ? '0 0 190 120' : '0 0 280 155'}
      className={compact ? 'w-full max-w-[180px] mx-auto' : 'w-full max-w-[270px] mx-auto'}
    >
      <defs>
        <marker id="angle-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#1E293B" />
        </marker>
      </defs>

      {arcFill && (
        <path
          d={`M ${cx} ${cy} L ${a1.x} ${a1.y} A ${arcR} ${arcR} 0 ${largeArc} 0 ${a2.x} ${a2.y} Z`}
          fill="#2563EB"
          fillOpacity="0.14"
        />
      )}
      <path
        d={`M ${a1.x} ${a1.y} A ${arcR} ${arcR} 0 ${largeArc} 0 ${a2.x} ${a2.y}`}
        fill="none"
        stroke="#2563EB"
        strokeWidth="1.8"
      />

      <line
        x1={cx}
        y1={cy}
        x2={p1.x}
        y2={p1.y}
        stroke="#1E293B"
        strokeWidth="2"
        markerEnd="url(#angle-arrow)"
      />
      <line
        x1={cx}
        y1={cy}
        x2={p2.x}
        y2={p2.y}
        stroke="#1E293B"
        strokeWidth="2"
        markerEnd="url(#angle-arrow)"
      />
      <circle cx={cx} cy={cy} r="3" fill="#1E293B" />

      {showLabels && (
        <>
          <text x={cx - 8} y={cy + 14} fontSize="11" fontWeight="700" fill="#334155">
            O
          </text>
          <text
            x={cx + (len + 12) * Math.cos(r1)}
            y={cy - (len + 12) * Math.sin(r1)}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fontWeight="700"
            fill="#334155"
          >
            A
          </text>
          <text
            x={cx + (len + 12) * Math.cos(r2)}
            y={cy - (len + 12) * Math.sin(r2)}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fontWeight="700"
            fill="#334155"
          >
            B
          </text>
        </>
      )}
    </svg>
  );
};

export const QuestionDiagram: React.FC<{ id: DiagramId }> = ({ id }) => {
  switch (id) {
    case 'q1_protractor':
      return <ProtractorSVG rayADeg={30} rayBDeg={115} labelA="A" labelB="B" />;

    case 'q2_estimate_obtuse':
      return <FreeAngleSVG angleDeg={135} rotationDeg={0} />;

    case 'q3_right_triangle_ext':
      return (
        <svg viewBox="0 0 320 175" className="w-full max-w-[300px] mx-auto">
          <defs>
            <marker id="q3-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0F172A" />
            </marker>
          </defs>
          {/* Triangle C(55,135), B(55,35), A(203,135) */}
          <polygon points="55,135 55,35 203,135" fill="#EFF6FF" fillOpacity="0.6" stroke="#0F172A" strokeWidth="1.8" />
          {/* Right angle marker at C */}
          <polyline points="55,120 70,120 70,135" fill="none" stroke="#0F172A" strokeWidth="1.4" />
          {/* Extended rays at A */}
          <line x1="203" y1="135" x2="295" y2="135" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q3-arr)" />
          <line x1="203" y1="135" x2="282" y2="188" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q3-arr)" />
          {/* Exterior 34 deg arc */}
          <path d="M 244 135 A 41 41 0 0 1 237 158" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <text x="252" y="151" fontSize="12" fontWeight="600" fill="#1E293B" className="font-mono-math">
            34°
          </text>
          {/* Angle alpha at B */}
          <path d="M 55 62 A 27 27 0 0 0 77 50" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <text x="64" y="75" fontSize="14" fontWeight="700" fill="#1D4ED8">
            α
          </text>
          <text x="41" y="34" fontSize="13" fontWeight="700" fill="#0F172A">B</text>
          <text x="41" y="142" fontSize="13" fontWeight="700" fill="#0F172A">C</text>
          <text x="197" y="152" fontSize="13" fontWeight="700" fill="#0F172A">A</text>
        </svg>
      );

    case 'q4_prism_net':
      return (
        <svg viewBox="0 0 340 190" className="w-full max-w-[330px] mx-auto">
          {/* Central strip of 4 rectangles: top flap (7x4), front (7x2), bottom flap (7x4)? Better: classic net */}
          {/* Let's draw: 3 central horizontal blocks: left cap (28), middle (98 -> 7cm), right cap (28 -> 2cm) and vertical height = 4cm (56px) and 2cm (28px) */}
          {/* Top face: x=85, y=42, w=98, h=56 (7x4) */}
          <rect x="85" y="42" width="98" height="56" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* Front face: x=85, y=98, w=98, h=28 (7x2) */}
          <rect x="85" y="98" width="98" height="28" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* Bottom face: x=85, y=126, w=98, h=56 (7x4) */}
          <rect x="85" y="126" width="98" height="56" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* Left side face: x=57, y=42, w=28, h=56 (2x4) */}
          <rect x="57" y="42" width="28" height="56" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* Right side face: x=183, y=42, w=28, h=56 (2x4) */}
          <rect x="183" y="42" width="28" height="56" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* Back face attached right of right side: x=211, y=42, w=98, h=56? Wait: 2x4 + 7x2? Let's make middle row height 56 (4cm), flaps height 28 (2cm) so left/right are 28x56 (2x4)! */}
          {/* Wait let's double check! If middle row is 98x56 (7cm x 4cm), then top and bottom flaps are 98x28 (7cm x 2cm), left/right flaps are 28x56 (2cm x 4cm), and far right face is 98x56 (7cm x 4cm)! That's 100% geometrically accurate! */}
          <rect x="85" y="42" width="98" height="28" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="85" y="70" width="98" height="56" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="85" y="126" width="98" height="28" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="57" y="70" width="28" height="56" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="183" y="70" width="28" height="56" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="211" y="70" width="98" height="56" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />

          {/* Dimension 7 cm top */}
          <line x1="85" y1="26" x2="183" y2="26" stroke="#334155" strokeWidth="1.2" />
          <line x1="85" y1="21" x2="85" y2="31" stroke="#334155" strokeWidth="1.2" />
          <line x1="183" y1="21" x2="183" y2="31" stroke="#334155" strokeWidth="1.2" />
          <text x="134" y="18" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
            7 cm
          </text>

          {/* Dimension 2 cm bottom */}
          <line x1="183" y1="168" x2="211" y2="168" stroke="#334155" strokeWidth="1.2" />
          <line x1="183" y1="163" x2="183" y2="173" stroke="#334155" strokeWidth="1.2" />
          <line x1="211" y1="163" x2="211" y2="173" stroke="#334155" strokeWidth="1.2" />
          <text x="197" y="183" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
            2 cm
          </text>

          {/* Dimension 4 cm right */}
          <line x1="322" y1="70" x2="322" y2="126" stroke="#334155" strokeWidth="1.2" />
          <line x1="317" y1="70" x2="327" y2="70" stroke="#334155" strokeWidth="1.2" />
          <line x1="317" y1="126" x2="327" y2="126" stroke="#334155" strokeWidth="1.2" />
          <text x="322" y="61" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
            4 cm
          </text>
        </svg>
      );

    case 'q5_cube_3d':
      return (
        <svg viewBox="0 0 260 175" className="w-full max-w-[240px] mx-auto">
          {/* Front face */}
          <polygon points="75,60 145,60 145,130 75,130" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
          {/* Top face */}
          <polygon points="75,60 110,32 180,32 145,60" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" />
          {/* Right face */}
          <polygon points="145,60 180,32 180,102 145,130" fill="#A7F3D0" stroke="#059669" strokeWidth="1.8" />
          {/* Right angle squares */}
          <polyline points="75,120 85,120 85,130" fill="none" stroke="#059669" strokeWidth="1.2" />
          <polyline points="135,130 135,120 145,120" fill="none" stroke="#059669" strokeWidth="1.2" />
          {/* Edge labels */}
          <text x="48" y="98" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">
            4 cm
          </text>
          <text x="110" y="150" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">
            4 cm
          </text>
          <text x="182" y="124" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">
            4 cm
          </text>
        </svg>
      );

    case 'q6_cube_net_options':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
          {/* Option A: Invalid (both flaps on top side) */}
          <div className="border border-slate-200 rounded-lg p-2 bg-white text-center">
            <div className="text-xs font-semibold text-slate-600 mb-1">A</div>
            <svg viewBox="0 0 110 75" className="w-full h-16">
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={15 + i * 20} y={35} width="20" height="20" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
              ))}
              <rect x="35" y="15" width="20" height="20" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
              <rect x="55" y="15" width="20" height="20" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
            </svg>
          </div>
          {/* Option B: Valid 1-4-1 cube net */}
          <div className="border border-slate-200 rounded-lg p-2 bg-white text-center">
            <div className="text-xs font-semibold text-slate-600 mb-1">B</div>
            <svg viewBox="0 0 110 75" className="w-full h-16">
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={15 + i * 20} y={27} width="20" height="20" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
              ))}
              <rect x="35" y="7" width="20" height="20" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
              <rect x="55" y="47" width="20" height="20" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
            </svg>
          </div>
          {/* Option C: Invalid (triangular prism net) */}
          <div className="border border-slate-200 rounded-lg p-2 bg-white text-center">
            <div className="text-xs font-semibold text-slate-600 mb-1">C</div>
            <svg viewBox="0 0 110 75" className="w-full h-16">
              {[0, 1, 2].map((i) => (
                <rect key={i} x={25 + i * 20} y={24} width="20" height="28" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
              ))}
              <polygon points="45,24 65,24 55,6" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
              <polygon points="45,52 65,52 55,70" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
            </svg>
          </div>
          {/* Option D: Invalid (fan/cone sectors) */}
          <div className="border border-slate-200 rounded-lg p-2 bg-white text-center">
            <div className="text-xs font-semibold text-slate-600 mb-1">D</div>
            <svg viewBox="0 0 110 75" className="w-full h-16">
              <path d="M 22 62 L 42 12 L 88 46 Z" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
              <line x1="22" y1="62" x2="66" y2="28" stroke="#475569" strokeWidth="1" />
              <circle cx="76" cy="54" r="11" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
            </svg>
          </div>
        </div>
      );

    case 'q7_square_prism_net':
      return (
        <svg viewBox="0 0 280 185" className="w-full max-w-[270px] mx-auto">
          {/* 4 vertical rectangles: 32 wide x 60 tall -> 4cm x 6cm */}
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={55 + i * 32}
              y={58}
              width="32"
              height="60"
              fill="#FEF3C7"
              stroke="#B45309"
              strokeWidth="1.4"
            />
          ))}
          {/* Top square 32x32 */}
          <rect x="87" y="26" width="32" height="32" fill="#FDE68A" stroke="#B45309" strokeWidth="1.4" />
          {/* Bottom square 32x32 */}
          <rect x="119" y="118" width="32" height="32" fill="#FDE68A" stroke="#B45309" strokeWidth="1.4" />

          {/* Top 4 cm label */}
          <line x1="87" y1="18" x2="119" y2="18" stroke="#334155" strokeWidth="1.1" />
          <text x="128" y="22" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
            4 cm
          </text>
          {/* Bottom 4 cm label */}
          <line x1="119" y1="160" x2="151" y2="160" stroke="#334155" strokeWidth="1.1" />
          <text x="135" y="175" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
            4 cm
          </text>
          {/* Right 6 cm label */}
          <line x1="196" y1="58" x2="196" y2="118" stroke="#334155" strokeWidth="1.1" />
          <line x1="191" y1="58" x2="201" y2="58" stroke="#334155" strokeWidth="1.1" />
          <line x1="191" y1="118" x2="201" y2="118" stroke="#334155" strokeWidth="1.1" />
          <text x="206" y="92" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
            6 cm
          </text>
        </svg>
      );

    case 'q8_prism_meters':
      return (
        <svg viewBox="0 0 300 165" className="w-full max-w-[290px] mx-auto">
          {/* Front: 55..185 (130w), 72..124 (52h) */}
          <polygon points="55,72 185,72 185,124 55,124" fill="#ECFDF5" stroke="#047857" strokeWidth="1.8" />
          <polygon points="55,72 105,34 235,34 185,72" fill="#D1FAE5" stroke="#047857" strokeWidth="1.8" />
          <polygon points="185,72 235,34 235,86 185,124" fill="#A7F3D0" stroke="#047857" strokeWidth="1.8" />
          <text x="32" y="102" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">
            3 m
          </text>
          <text x="120" y="145" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">
            7 m
          </text>
          <text x="226" y="114" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">
            5 m
          </text>
        </svg>
      );

    case 'q9_complementary':
      return (
        <svg viewBox="0 0 260 175" className="w-full max-w-[240px] mx-auto">
          <defs>
            <marker id="q9-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0F172A" />
            </marker>
          </defs>
          {/* O at (75, 138) */}
          <line x1="75" y1="138" x2="75" y2="28" stroke="#0F172A" strokeWidth="2" markerEnd="url(#q9-arr)" />
          <line x1="75" y1="138" x2="205" y2="138" stroke="#0F172A" strokeWidth="2" markerEnd="url(#q9-arr)" />
          {/* 28° ray */}
          <line x1="75" y1="138" x2="180" y2="82" stroke="#0F172A" strokeWidth="2" markerEnd="url(#q9-arr)" />
          {/* Right angle box */}
          <polyline points="75,122 91,122 91,138" fill="none" stroke="#64748B" strokeWidth="1.2" />
          {/* 28° sector */}
          <path d="M 75 138 L 122 138 A 47 47 0 0 0 116 116 Z" fill="#2563EB" fillOpacity="0.16" />
          <text x="132" y="128" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
            28°
          </text>
          <text x="95" y="92" fontSize="14" fontWeight="700" fill="#1D4ED8" className="font-mono-math">
            x
          </text>
          <text x="64" y="150" fontSize="12" fontWeight="700" fill="#0F172A">O</text>
          <text x="75" y="17" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">C</text>
          <text x="216" y="142" fontSize="12" fontWeight="700" fill="#0F172A">A</text>
          <text x="190" y="76" fontSize="12" fontWeight="700" fill="#0F172A">B</text>
        </svg>
      );

    case 'q10_intersecting_lines':
      return (
        <svg viewBox="0 0 300 165" className="w-full max-w-[290px] mx-auto">
          <defs>
            <marker id="q10-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0F172A" />
            </marker>
          </defs>
          {/* Line L1 descending */}
          <line x1="45" y1="45" x2="255" y2="120" stroke="#0F172A" strokeWidth="2" markerEnd="url(#q10-arr)" />
          <line x1="255" y1="120" x2="45" y2="45" stroke="#0F172A" strokeWidth="2" markerEnd="url(#q10-arr)" />
          {/* Line L2 ascending */}
          <line x1="45" y1="120" x2="255" y2="45" stroke="#0F172A" strokeWidth="2" markerEnd="url(#q10-arr)" />
          <line x1="255" y1="45" x2="45" y2="120" stroke="#0F172A" strokeWidth="2" markerEnd="url(#q10-arr)" />

          <text x="265" y="42" fontSize="12" fontWeight="700" fill="#0F172A">L₂</text>
          <text x="265" y="128" fontSize="12" fontWeight="700" fill="#0F172A">L₁</text>
          <text x="150" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">O</text>
          <text x="150" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill="#DC2626" className="font-mono-math">x</text>
          <text x="150" y="132" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">128°</text>
          <text x="206" y="86" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">52°</text>
          <text x="94" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fill="#DC2626" className="font-mono-math">y</text>
        </svg>
      );

    case 'q11_prism_volume':
      return (
        <svg viewBox="0 0 280 165" className="w-full max-w-[270px] mx-auto">
          <polygon points="65,58 175,58 175,118 65,118" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
          <polygon points="65,58 105,30 215,30 175,58" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <polygon points="175,58 215,30 215,90 175,118" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="40" y="92" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">
            4 cm
          </text>
          <text x="120" y="139" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">
            6 cm
          </text>
          <text x="210" y="114" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" className="font-mono-math">
            3 cm
          </text>
        </svg>
      );

    case 'q12_cube_net_face_area':
      return (
        <svg viewBox="0 0 340 140" className="w-full max-w-[330px] mx-auto">
          {/* Cube net on left */}
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={20 + i * 32}
              y={54}
              width="32"
              height="32"
              fill={i === 0 ? '#EFF6FF' : '#FFFFFF'}
              stroke="#334155"
              strokeWidth="1.4"
            />
          ))}
          <rect x="52" y="22" width="32" height="32" fill="#FFFFFF" stroke="#334155" strokeWidth="1.4" />
          <rect x="52" y="86" width="32" height="32" fill="#FFFFFF" stroke="#334155" strokeWidth="1.4" />
          <text x="36" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1D4ED8" className="font-mono-math">
            16 cm²
          </text>
          {/* Blue arrow */}
          <path d="M 165 65 L 195 65 L 195 57 L 214 70 L 195 83 L 195 75 L 165 75 Z" fill="#2563EB" />
          {/* 3D Cube on right */}
          <polygon points="240,56 286,56 286,102 240,102" fill="#EFF6FF" stroke="#334155" strokeWidth="1.5" />
          <polygon points="240,56 262,38 308,38 286,56" fill="#DBEAFE" stroke="#334155" strokeWidth="1.5" />
          <polygon points="286,56 308,38 308,84 286,102" fill="#BFDBFE" stroke="#334155" strokeWidth="1.5" />
        </svg>
      );

    case 'q13_parallel_corresponding':
      return (
        <svg viewBox="0 0 310 175" className="w-full max-w-[300px] mx-auto">
          <defs>
            <marker id="q13-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0F172A" />
            </marker>
          </defs>
          {/* Parallel L1, L2 */}
          <line x1="50" y1="60" x2="255" y2="60" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q13-arr)" />
          <line x1="255" y1="60" x2="50" y2="60" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q13-arr)" />
          <line x1="50" y1="120" x2="255" y2="120" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q13-arr)" />
          <line x1="255" y1="120" x2="50" y2="120" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q13-arr)" />
          {/* Transversal L3 */}
          <line x1="100" y1="158" x2="205" y2="20" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q13-arr)" />
          <line x1="205" y1="20" x2="100" y2="158" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q13-arr)" />

          {/* Arc for beta on L1 */}
          <path d="M 192 60 A 18 18 0 0 0 185 46" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <text x="197" y="48" fontSize="14" fontWeight="700" fill="#1D4ED8">
            β
          </text>
          {/* Arc for 64 deg on L2 */}
          <path d="M 148 120 A 18 18 0 0 0 140 105" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <text x="154" y="109" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
            64°
          </text>

          <text x="266" y="64" fontSize="12" fontWeight="700" fill="#0F172A">L₁</text>
          <text x="266" y="124" fontSize="12" fontWeight="700" fill="#0F172A">L₂</text>
          <text x="108" y="168" fontSize="12" fontWeight="700" fill="#0F172A">L₃</text>
        </svg>
      );

    case 'q14_triangle_exterior':
      return (
        <svg viewBox="0 0 300 165" className="w-full max-w-[290px] mx-auto">
          {/* Base extended to right */}
          <line x1="40" y1="130" x2="275" y2="130" stroke="#0F172A" strokeWidth="1.8" />
          {/* Triangle vertices: (60,130), (105,30), (205,130) */}
          <polygon points="60,130 105,30 205,130" fill="#EFF6FF" fillOpacity="0.6" stroke="#0F172A" strokeWidth="1.8" />
          {/* 85 deg arc bottom-left */}
          <path d="M 85 130 A 25 25 0 0 0 70 107" fill="none" stroke="#2563EB" strokeWidth="1.6" />
          <text x="77" y="118" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">85°</text>
          {/* x arc top */}
          <path d="M 96 51 A 23 23 0 0 0 121 46" fill="none" stroke="#2563EB" strokeWidth="1.6" />
          <text x="103" y="66" fontSize="14" fontWeight="700" fill="#1D4ED8" className="font-mono-math">x</text>
          {/* 125 deg exterior arc bottom-right */}
          <path d="M 188 113 A 24 24 0 0 1 229 130" fill="none" stroke="#DC2626" strokeWidth="1.6" />
          <text x="215" y="114" fontSize="12" fontWeight="600" fill="#DC2626" className="font-mono-math">125°</text>
        </svg>
      );

    case 'q15_quad_sum':
      return (
        <svg viewBox="0 0 280 155" className="w-full max-w-[270px] mx-auto">
          <polygon points="55,120 85,35 225,45 205,125" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="55" y1="120" x2="225" y2="45" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="72" y="109" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">1</text>
          <text x="93" y="54" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">2</text>
          <text x="202" y="60" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">3</text>
          <text x="190" y="114" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">4</text>
        </svg>
      );

    case 'q16_vertical_angles':
      return (
        <svg viewBox="0 0 280 120" className="w-full max-w-[270px] mx-auto">
          <defs>
            <marker id="q16-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0F172A" />
            </marker>
          </defs>
          <line x1="40" y1="30" x2="240" y2="90" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q16-arr)" />
          <line x1="240" y1="90" x2="40" y2="30" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q16-arr)" />
          <line x1="40" y1="90" x2="240" y2="30" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q16-arr)" />
          <line x1="240" y1="30" x2="40" y2="90" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q16-arr)" />
          <path d="M 85 44 A 58 58 0 0 0 85 76" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <path d="M 195 44 A 58 58 0 0 1 195 76" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <text x="103" y="64" fontSize="14" fontWeight="700" fill="#1D4ED8">α</text>
          <text x="169" y="64" fontSize="14" fontWeight="700" fill="#1D4ED8">β</text>
        </svg>
      );

    case 'q17_cube_net_edge':
      return (
        <svg viewBox="0 0 260 185" className="w-full max-w-[240px] mx-auto">
          {/* Staircase net: 2 left, 3 vertical, 1 bottom-right */}
          <rect x="42" y="75" width="38" height="38" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="80" y="75" width="38" height="38" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="118" y="37" width="38" height="38" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="118" y="75" width="38" height="38" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="118" y="113" width="38" height="38" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="156" y="113" width="38" height="38" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          {/* 5 cm bracket on top square */}
          <line x1="118" y1="26" x2="156" y2="26" stroke="#1D4ED8" strokeWidth="1.5" />
          <circle cx="118" cy="26" r="2.2" fill="#1D4ED8" />
          <circle cx="156" cy="26" r="2.2" fill="#1D4ED8" />
          <text x="137" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1D4ED8" className="font-mono-math">
            5 cm
          </text>
        </svg>
      );

    case 'q18_tall_prism_volume':
      return (
        <svg viewBox="0 0 220 185" className="w-full max-w-[210px] mx-auto">
          <polygon points="82,36 116,36 116,144 82,144" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.6" />
          <polygon points="82,36 98,22 132,22 116,36" fill="#DBEAFE" stroke="#0F172A" strokeWidth="1.6" />
          <polygon points="116,36 132,22 132,130 116,144" fill="#BFDBFE" stroke="#0F172A" strokeWidth="1.6" />
          <text x="154" y="88" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">8 cm</text>
          <text x="138" y="146" fontSize="11" fontWeight="600" fill="#0F172A" className="font-mono-math">3 cm</text>
          <text x="99" y="162" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">2 cm</text>
        </svg>
      );

    case 'q19_unit_cubes': {
      // 4 wide (x), 3 deep (z), 2 high (y) = 24 unit cubes
      const nx = 4;
      const ny = 2;
      const nz = 3;
      const ux = 28;
      const uy = 26;
      const dx = 16;
      const dy = -12;
      const ox = 62;
      const oy = 128;

      const cubes: React.ReactNode[] = [];
      // Painter's order: back-to-front (z from nz-1 down to 0), bottom-to-top (y from 0 to ny-1), left-to-right (x from 0 to nx-1)
      for (let z = nz - 1; z >= 0; z--) {
        for (let y = 0; y < ny; y++) {
          for (let x = 0; x < nx; x++) {
            const px = ox + x * ux + z * dx;
            const py = oy - y * uy + z * dy;
            cubes.push(
              <g key={`${x}-${y}-${z}`}>
                {/* Front */}
                <polygon
                  points={`${px},${py} ${px + ux},${py} ${px + ux},${py + uy} ${px},${py + uy}`}
                  fill="#FCE7F3"
                  stroke="#1E293B"
                  strokeWidth="1.2"
                />
                {/* Top */}
                <polygon
                  points={`${px},${py} ${px + dx},${py + dy} ${px + ux + dx},${py + dy} ${px + ux},${py}`}
                  fill="#FDF2F8"
                  stroke="#1E293B"
                  strokeWidth="1.2"
                />
                {/* Right */}
                <polygon
                  points={`${px + ux},${py} ${px + ux + dx},${py + dy} ${px + ux + dx},${py + uy + dy} ${px + ux},${py + uy}`}
                  fill="#FBCFE8"
                  stroke="#1E293B"
                  strokeWidth="1.2"
                />
              </g>
            );
          }
        }
      }
      return (
        <svg viewBox="0 0 280 180" className="w-full max-w-[260px] mx-auto">
          {cubes}
        </svg>
      );
    }

    case 'q20_parallel_supplementary':
      return (
        <svg viewBox="0 0 300 170" className="w-full max-w-[290px] mx-auto">
          <line x1="45" y1="62" x2="255" y2="62" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="45" y1="118" x2="255" y2="118" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="95" y1="18" x2="205" y2="155" stroke="#0F172A" strokeWidth="1.8" />
          {/* 68° acute interior at L1 */}
          <path d="M 105 62 A 22 22 0 0 0 116 44" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <text x="108" y="45" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">68°</text>
          {/* alpha obtuse interior at L2 */}
          <path d="M 197 118 A 22 22 0 0 0 162 101" fill="none" stroke="#DC2626" strokeWidth="1.8" />
          <text x="184" y="106" fontSize="14" fontWeight="700" fill="#DC2626">α</text>
          <text x="264" y="66" fontSize="12" fontWeight="700" fill="#0F172A">L₁</text>
          <text x="264" y="122" fontSize="12" fontWeight="700" fill="#0F172A">L₂</text>
          <text x="86" y="25" fontSize="12" fontWeight="700" fill="#0F172A">T</text>
        </svg>
      );

    case 'q21_classify_acute':
      return <FreeAngleSVG angleDeg={52} rotationDeg={0} />;
  }
};

export const ContextInclinationSVG: React.FC<{
  type: 'ramp' | 'roof' | 'ladder' | 'pole';
}> = ({ type }) => {
  switch (type) {
    case 'ramp':
      return (
        <svg viewBox="0 0 140 90" className="w-full h-24">
          <line x1="15" y1="72" x2="125" y2="72" stroke="#64748B" strokeWidth="2" />
          <polygon points="20,72 118,72 118,46" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <path d="M 52 72 A 32 32 0 0 0 50 64" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="24" y="24" fontSize="10" fontWeight="600" fill="#475569">Rampa</text>
        </svg>
      );
    case 'roof':
      return (
        <svg viewBox="0 0 140 90" className="w-full h-24">
          <rect x="30" y="50" width="80" height="30" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
          <polygon points="20,50 70,20 120,50" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
          <line x1="20" y1="50" x2="120" y2="50" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 2" />
          <path d="M 44 50 A 24 24 0 0 0 40 38" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="24" y="16" fontSize="10" fontWeight="600" fill="#475569">Techo</text>
        </svg>
      );
    case 'ladder':
      return (
        <svg viewBox="0 0 140 90" className="w-full h-24">
          {/* Wall & ground */}
          <line x1="20" y1="76" x2="115" y2="76" stroke="#64748B" strokeWidth="2" />
          <rect x="92" y="16" width="16" height="60" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
          {/* Ladder ~70 deg */}
          <line x1="65" y1="76" x2="92" y2="18" stroke="#1D4ED8" strokeWidth="2.8" />
          <line x1="72" y1="62" x2="77" y2="62" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="78" y1="48" x2="83" y2="48" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="84" y1="34" x2="89" y2="34" stroke="#1D4ED8" strokeWidth="1.6" />
          <path d="M 85 76 A 20 20 0 0 0 74 58" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="16" y="24" fontSize="10" fontWeight="600" fill="#475569">Escalera</text>
        </svg>
      );
    case 'pole':
      return (
        <svg viewBox="0 0 140 90" className="w-full h-24">
          <line x1="20" y1="76" x2="120" y2="76" stroke="#64748B" strokeWidth="2" />
          <line x1="65" y1="76" x2="65" y2="16" stroke="#059669" strokeWidth="3" />
          <polygon points="65,18 92,25 65,33" fill="#10B981" />
          <polyline points="65,62 79,62 79,76" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="18" y="24" fontSize="10" fontWeight="600" fill="#475569">Poste</text>
        </svg>
      );
  }
};

export const PolygonProblemSVG: React.FC<{
  type: 'triangle1' | 'triangle2' | 'quadrilateral';
}> = ({ type }) => {
  if (type === 'triangle1') {
    return (
      <svg viewBox="0 0 240 140" className="w-full max-w-[230px] mx-auto">
        <polygon points="35,115 115,25 205,115" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
        <text x="64" y="106" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">55°</text>
        <text x="115" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">65°</text>
        <text x="172" y="106" fontSize="14" fontWeight="700" fill="#DC2626">α</text>
      </svg>
    );
  }
  if (type === 'triangle2') {
    return (
      <svg viewBox="0 0 240 140" className="w-full max-w-[230px] mx-auto">
        <polygon points="35,30 65,110 210,110" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
        <text x="48" y="55" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">25°</text>
        <text x="74" y="101" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">110°</text>
        <text x="165" y="101" fontSize="14" fontWeight="700" fill="#DC2626">γ</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 140" className="w-full max-w-[230px] mx-auto">
      <polygon points="45,115 45,35 135,35 195,115" fill="#ECFDF5" stroke="#047857" strokeWidth="1.8" />
      <polyline points="45,49 59,49 59,35" fill="none" stroke="#047857" strokeWidth="1.4" />
      <polyline points="45,101 59,101 59,115" fill="none" stroke="#047857" strokeWidth="1.4" />
      <text x="64" y="54" fontSize="11" fontWeight="600" fill="#0F172A" className="font-mono-math">90°</text>
      <text x="64" y="104" fontSize="11" fontWeight="600" fill="#0F172A" className="font-mono-math">90°</text>
      <text x="112" y="54" fontSize="12" fontWeight="700" fill="#0F172A" className="font-mono-math">115°</text>
      <text x="162" y="106" fontSize="14" fontWeight="700" fill="#DC2626">δ</text>
    </svg>
  );
};

export const Q25ParallelDiagramSVG: React.FC = () => (
  <svg viewBox="0 0 360 185" className="w-full max-w-[340px] mx-auto">
    <defs>
      <marker id="q25-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Parallel L2 (upper) and L1 (lower) tilted slightly upward */}
    <line x1="40" y1="95" x2="265" y2="30" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q25-arr)" />
    <line x1="265" y1="30" x2="40" y2="95" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q25-arr)" />

    <line x1="75" y1="152" x2="300" y2="87" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q25-arr)" />
    <line x1="300" y1="87" x2="75" y2="152" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q25-arr)" />

    {/* Transversal L3 descending */}
    <line x1="45" y1="26" x2="285" y2="156" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q25-arr)" />
    <line x1="285" y1="156" x2="45" y2="26" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#q25-arr)" />

    {/* Intersection 1 (L2 & L3) approx (125, 70) */}
    <text x="128" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1D4ED8" className="font-mono-math">
      124°
    </text>
    <text x="86" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="#DC2626" className="font-mono-math">
      a
    </text>
    <text x="119" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="#DC2626" className="font-mono-math">
      b
    </text>

    {/* Intersection 2 (L1 & L3) approx (195, 117) */}
    <text x="200" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="#DC2626" className="font-mono-math">
      d
    </text>
    <text x="190" y="142" textAnchor="middle" fontSize="13" fontWeight="700" fill="#DC2626" className="font-mono-math">
      c
    </text>

    <text x="276" y="30" fontSize="12" fontWeight="700" fill="#0F172A">L₂</text>
    <text x="311" y="88" fontSize="12" fontWeight="700" fill="#0F172A">L₁</text>
    <text x="295" y="164" fontSize="12" fontWeight="700" fill="#0F172A">L₃</text>
  </svg>
);

export const Q27GiftBoxSVG: React.FC = () => (
  <svg viewBox="0 0 280 155" className="w-full max-w-[260px] mx-auto">
    <polygon points="50,58 170,58 170,114 50,114" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
    <polygon points="50,58 92,30 212,30 170,58" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
    <polygon points="170,58 212,30 212,86 170,114" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.8" />
    <text x="26" y="90" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
      4 cm
    </text>
    <text x="110" y="134" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
      10 cm
    </text>
    <text x="205" y="110" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" className="font-mono-math">
      6 cm
    </text>
  </svg>
);
