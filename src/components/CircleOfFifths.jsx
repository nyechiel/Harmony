const MAJOR_KEYS = ['C', 'G', 'D', 'A', 'E', 'B', 'F#/Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F'];
const MINOR_KEYS = ['Am', 'Em', 'Bm', 'F#m', 'C#m', 'G#m', 'Ebm', 'Bbm', 'Fm', 'Cm', 'Gm', 'Dm'];
const SHARPS_FLATS = ['0', '1#', '2#', '3#', '4#', '5#/7b', '6b', '5b', '4b', '3b', '2b', '1b'];

const CX = 200;
const CY = 200;
const R_OUTER = 170;
const R_MAJOR = 135;
const R_MINOR = 100;
const R_SF = 65;

function polarToXY(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export default function CircleOfFifths({ highlight = [] }) {
  const highlightSet = new Set(highlight);

  return (
    <div className="flex justify-center">
      <svg viewBox="0 0 400 400" className="w-full max-w-md" role="img" aria-labelledby="cof-title cof-desc">
        <title id="cof-title">Circle of Fifths</title>
        <desc id="cof-desc">Diagram showing major keys, their relative minor keys, and key signatures arranged by fifths</desc>
        <circle cx={CX} cy={CY} r={R_OUTER} fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <circle cx={CX} cy={CY} r={R_MINOR - 20} fill="#0f172a" stroke="#334155" strokeWidth="1" />

        {MAJOR_KEYS.map((key, i) => {
          const angle = i * 30;
          const major = polarToXY(CX, CY, R_MAJOR, angle);
          const minor = polarToXY(CX, CY, R_MINOR, angle);
          const sf = polarToXY(CX, CY, R_SF, angle);
          const isHighlighted = highlightSet.has(key);

          return (
            <g key={key}>
              {isHighlighted && (
                <circle cx={major.x} cy={major.y} r="22" fill="#6366f1" opacity="0.3" />
              )}
              <text
                x={major.x}
                y={major.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="14"
                fontWeight="bold"
                fill={isHighlighted ? '#a5b4fc' : '#e2e8f0'}
              >
                {key}
              </text>
              <text
                x={minor.x}
                y={minor.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="11"
                fill={isHighlighted ? '#93c5fd' : '#94a3b8'}
              >
                {MINOR_KEYS[i]}
              </text>
              <text
                x={sf.x}
                y={sf.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="9"
                fill="#64748b"
              >
                {SHARPS_FLATS[i]}
              </text>
            </g>
          );
        })}

        {highlight.length >= 2 && (() => {
          const indices = highlight.map(k => MAJOR_KEYS.indexOf(k)).filter(i => i >= 0);
          if (indices.length < 2) return null;
          const points = indices.map(i => polarToXY(CX, CY, R_MAJOR, i * 30));
          return points.slice(1).map((pt, i) => (
            <line
              key={i}
              x1={points[i].x}
              y1={points[i].y}
              x2={pt.x}
              y2={pt.y}
              stroke="#818cf8"
              strokeWidth="2"
              strokeDasharray="6 4"
              opacity="0.6"
            />
          ));
        })()}
      </svg>
    </div>
  );
}
