import { useId } from 'react';
import { RANK_LADDER, type MatraTNI } from '../types/game';

interface RankInsigniaProps {
  pangkat: string;
  size?: 'sm' | 'md' | 'lg';
  matra?: MatraTNI;
}

export type RankCode =
  | 'jenderal'
  | 'letjen'
  | 'mayjen'
  | 'brigjen'
  | 'kolonel'
  | 'letkol'
  | 'mayor'
  | 'kapten'
  | 'lettu'
  | 'letda'
  | 'peltu'
  | 'pelda'
  | 'serma'
  | 'serka'
  | 'sertu'
  | 'serda'
  | 'kopka'
  | 'koptu'
  | 'kopda'
  | 'praka'
  | 'pratu'
  | 'prada'
  | 'sermatutar'
  | 'sertar'
  | 'capratar'
  | 'ri1';

export function resolveRankCode(pangkat: string): RankCode {
  const n = pangkat.trim().toLowerCase().replace(/\s+/g, ' ');

  if (n.includes('panglima tertinggi') || n === 'ri-1' || n === 'ri 1') return 'ri1';

  // Taruna Akademi (MUST be checked BEFORE "serma" / "brigadir"!)
  if (n.includes('sermatutar') || n.includes('brigadir taruna utama') || n.includes('brigtar utama')) {
    return 'sermatutar';
  }
  if (n.includes('sertar') || n.includes('brigadir dua taruna') || n.includes('brigtar')) {
    return 'sertar';
  }
  if (n.includes('capratar') || n.includes('bhayangkara taruna') || n.includes('bhatar')) {
    return 'capratar';
  }

  // Perwira Tinggi (check specific multi-word ranks before generic "jenderal", "laksamana", "marsekal", or "mayor")
  if (
    n.includes('letnan jenderal') ||
    n.includes('letjen') ||
    n.includes('komisaris jenderal') ||
    n.includes('komjen') ||
    n.includes('laksamana madya') ||
    n.includes('laksdya') ||
    n.includes('marsekal madya') ||
    n.includes('marsdya')
  ) {
    return 'letjen';
  }
  if (
    n.includes('mayor jenderal') ||
    n.includes('mayjen') ||
    n.includes('inspektur jenderal') ||
    n.includes('irjen') ||
    n.includes('laksamana muda') ||
    n.includes('laksda') ||
    n.includes('marsekal muda') ||
    n.includes('marsda')
  ) {
    return 'mayjen';
  }
  if (
    n.includes('brigadir jenderal') ||
    n.includes('brigjen') ||
    n.includes('laksamana pertama') ||
    n.includes('laksma') ||
    n.includes('marsekal pertama') ||
    n.includes('marsma')
  ) {
    return 'brigjen';
  }
  if (n.includes('jenderal') || n.includes('laksamana') || n.includes('marsekal')) return 'jenderal';

  // Bintara Tinggi (MUST be checked BEFORE "letnan satu" / "letnan dua"!)
  if (
    n.includes('pembantu letnan satu') ||
    n.includes('pembantu letnan 1') ||
    n.includes('peltu') ||
    /\baiptu\b/.test(n)
  ) {
    return 'peltu';
  }
  if (
    n.includes('pembantu letnan dua') ||
    n.includes('pembantu letnan 2') ||
    n.includes('pelda') ||
    /\baipda\b/.test(n)
  ) {
    return 'pelda';
  }

  // Perwira Menengah (check AKBP and AKP before Kompol so substrings don't collide!)
  if (n.includes('letnan kolonel') || n.includes('letkol') || n.includes('ajun komisaris besar') || /\bakbp\b/.test(n)) {
    return 'letkol';
  }
  if (n.includes('kolonel') || n.includes('komisaris besar') || n.includes('kombes')) {
    return 'kolonel';
  }
  if (n.includes('kapten') || n.includes('ajun komisaris polisi') || /\bakp\b/.test(n)) {
    return 'kapten';
  }
  if (
    (n.includes('mayor') && !n.includes('sersan')) ||
    (n.includes('komisaris polisi') && !n.includes('ajun')) ||
    /\bkompol\b/.test(n)
  ) {
    return 'mayor';
  }

  // Perwira Pertama
  if (n.includes('letnan satu') || n.includes('letnan 1') || n.includes('lettu') || n.includes('inspektur polisi satu') || /\biptu\b/.test(n)) {
    return 'lettu';
  }
  if (n.includes('letnan dua') || n.includes('letnan 2') || n.includes('letda') || n.includes('inspektur polisi dua') || /\bipda\b/.test(n)) {
    return 'letda';
  }

  // Bintara (TNI & Polri)
  if (n.includes('sersan mayor') || /\b(serma|bripka)\b/.test(n)) return 'serma';
  if (n.includes('sersan kepala') || /\b(serka|brigadir)\b/.test(n)) return 'serka';
  if (n.includes('sersan satu') || n.includes('sersan 1') || /\b(sertu|briptu)\b/.test(n)) return 'sertu';
  if (n.includes('sersan dua') || n.includes('sersan 2') || /\b(serda|bripda)\b/.test(n)) return 'serda';

  // Tamtama Kepala
  if (n.includes('kopral kepala') || /\b(kopka|abrip|abripka)\b/.test(n)) return 'kopka';
  if (n.includes('kopral satu') || n.includes('kopral 1') || /\b(koptu|abriptu)\b/.test(n)) return 'koptu';
  if (n.includes('kopral dua') || n.includes('kopral 2') || /\b(kopda|abripda)\b/.test(n)) return 'kopda';

  // Tamtama Prajurit / Kelasi (AL) / Bhayangkara (Polri)
  if (n.includes('prajurit kepala') || n.includes('kelasi kepala') || n.includes('bhayangkara kepala') || /\b(praka|klk|bharaka)\b/.test(n)) {
    return 'praka';
  }
  if (n.includes('prajurit satu') || n.includes('kelasi satu') || n.includes('bhayangkara satu') || /\b(pratu|kls|bharatu)\b/.test(n)) {
    return 'pratu';
  }
  if (n.includes('prajurit dua') || n.includes('kelasi dua') || n.includes('bhayangkara dua') || /\b(prada|kld|bharada)\b/.test(n)) {
    return 'prada';
  }

  return 'letda';
}

const CODE_TO_LADDER_PANGKAT: Partial<Record<RankCode, string>> = {
  capratar: 'Capratar',
  sertar: 'Sertar',
  sermatutar: 'Sermatutar',
  letda: 'Letnan Dua',
  lettu: 'Letnan Satu',
  kapten: 'Kapten',
  mayor: 'Mayor',
  letkol: 'Letnan Kolonel',
  kolonel: 'Kolonel',
  brigjen: 'Brigadir Jenderal',
  mayjen: 'Mayor Jenderal',
  letjen: 'Letnan Jenderal',
  jenderal: 'Jenderal',
};

export function findRankInfo(pangkat: string) {
  const code = resolveRankCode(pangkat);
  const mapped = CODE_TO_LADDER_PANGKAT[code];
  if (mapped) {
    const exact = RANK_LADDER.find((r) => r.pangkat === mapped);
    if (exact) return exact;
  }

  const normalized = pangkat.trim().toLowerCase();
  const sorted = [...RANK_LADDER].sort((a, b) => b.pangkat.length - a.pangkat.length);
  return (
    sorted.find(
      (r) =>
        normalized === r.pangkat.toLowerCase() ||
        normalized === r.singkat.toLowerCase() ||
        normalized.includes(r.pangkat.toLowerCase()) ||
        normalized.includes(r.singkat.toLowerCase()),
    ) ?? RANK_LADDER[3]
  );
}

function GoldStar({ cx, cy, r, goldId }: { cx: number; cy: number; r: number; goldId: string }) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.42;
    pts.push(`${(cx + Math.cos(angle) * rad).toFixed(2)},${(cy + Math.sin(angle) * rad).toFixed(2)}`);
  }
  return (
    <g>
      <polygon
        points={pts.join(' ')}
        fill={`url(#${goldId})`}
        stroke="#784b06"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r={r * 0.16} fill="#fff7cc" opacity="0.9" />
    </g>
  );
}

function Melati({ cx, cy, r, goldId }: { cx: number; cy: number; r: number; goldId: string }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {petals.map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy={-r * 0.56}
          rx={r * 0.36}
          ry={r * 0.5}
          transform={`rotate(${deg})`}
          fill={`url(#${goldId})`}
          stroke="#714407"
          strokeWidth="0.9"
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.28} fill="#fef08a" stroke="#714407" strokeWidth="0.9" />
    </g>
  );
}

function KartikaOrnament({ cx, cy, goldId }: { cx: number; cy: number; goldId: string }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <path
        d="M0,-10 C5,-5 8,0 5,7 C2,10 -2,10 -5,7 C-8,0 -5,-5 0,-10 Z"
        fill={`url(#${goldId})`}
        stroke="#714407"
        strokeWidth="0.9"
      />
      <path
        d="M-9,2 C-9,9 -3,12 0,12 C3,12 9,9 9,2"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="0" cy="-1" r="2.2" fill="#fffbeb" />
    </g>
  );
}

function inferMatraFromRank(pangkat: string, explicit?: MatraTNI): MatraTNI {
  if (explicit) return explicit;
  const n = pangkat.toLowerCase();
  if (n.includes('laksamana') || n.includes('laksma') || n.includes('laksda') || n.includes('laksdya')) {
    return 'TNI AL';
  }
  if (n.includes('marsekal') || n.includes('marsma') || n.includes('marsda') || n.includes('marsdya')) {
    return 'TNI AU';
  }
  if (
    n.includes('polisi') ||
    n.includes('pol.') ||
    n.includes('polri') ||
    n.includes('bhatar') ||
    n.includes('brigtar') ||
    n.includes('bhayangkara') ||
    n.includes('kompol') ||
    n.includes('kombes') ||
    n.includes('irjen') ||
    n.includes('komjen') ||
    /\b(ipda|iptu|akp|akbp|aiptu|aipda|bripka|briptu|bripda|bharaka|bharatu|bharada|abrip|brigadir)\b/.test(n)
  ) {
    return 'Polri';
  }
  return 'TNI AD';
}

export function RankInsignia({ pangkat, size = 'md', matra }: RankInsigniaProps) {
  const uid = useId().replace(/:/g, '');
  const code = resolveRankCode(pangkat);
  const resolvedMatra = inferMatraFromRank(pangkat, matra);

  const isChevron =
    code === 'serma' ||
    code === 'serka' ||
    code === 'sertu' ||
    code === 'serda' ||
    code === 'kopka' ||
    code === 'koptu' ||
    code === 'kopda';

  const isHorizontalBar = code === 'praka' || code === 'pratu' || code === 'prada';

  const dims =
    size === 'lg'
      ? isHorizontalBar
        ? 'w-14 h-12'
        : isChevron
          ? 'w-14 h-14'
          : 'w-13 h-21'
      : size === 'sm'
        ? isHorizontalBar
          ? 'w-10 h-8'
          : isChevron
            ? 'w-9 h-9'
            : 'w-8 h-13'
        : isHorizontalBar
          ? 'w-12 h-10'
          : isChevron
            ? 'w-11 h-11'
            : 'w-11 h-18';

  const isPati =
    code === 'jenderal' ||
    code === 'letjen' ||
    code === 'mayjen' ||
    code === 'brigjen' ||
    code === 'ri1';
  const isPamen = code === 'kolonel' || code === 'letkol' || code === 'mayor';
  const isPama = code === 'kapten' || code === 'lettu' || code === 'letda';
  const isTaruna = code === 'sermatutar' || code === 'sertar' || code === 'capratar';

  const clothId = `cloth_${uid}_${code}`;
  const goldId = `gold_${uid}_${code}`;
  const redId = `red_${uid}_${code}`;
  const weaveId = `weave_${uid}_${code}`;

  // 1. Chevron V-shape shield (Bintara gold / Tamtama Kepala crimson)
  if (isChevron) {
    const count =
      code === 'serma'
        ? 4
        : code === 'serka' || code === 'kopka'
          ? 3
          : code === 'sertu' || code === 'koptu'
            ? 2
            : 1;
    const isRed = code === 'kopka' || code === 'koptu' || code === 'kopda';
    const fillUrl = isRed ? `url(#${redId})` : `url(#${goldId})`;
    const strokeClr = isRed ? '#5f0f0f' : '#714407';
    const spacing = count === 4 ? 11.5 : 14;
    const startY = count === 4 ? 25 : count === 3 ? 27 : count === 2 ? 32 : 38;
    const thickness = count === 4 ? 6.5 : 8.5;

    return (
      <div
        className={`${dims} relative rounded-sm overflow-hidden shrink-0 select-none shadow-sm`}
        title={`Tanda pangkat ${pangkat}`}
        aria-label={`Tanda pangkat ${pangkat}`}
      >
        <svg key={code} viewBox="0 0 100 100" className="w-full h-full block">
          <defs>
            <linearGradient id={clothId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={resolvedMatra === 'Polri' ? '#3d3524' : '#1e5128'} />
              <stop offset="100%" stopColor={resolvedMatra === 'Polri' ? '#201b11' : '#0d2614'} />
            </linearGradient>
            <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#a16207" />
            </linearGradient>
            <linearGradient id={redId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f87171" />
              <stop offset="50%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
          </defs>
          <polygon
            points="6,6 94,6 94,58 50,94 6,58"
            fill={`url(#${clothId})`}
            stroke="#e5e7eb"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <text
            x="50"
            y="20"
            textAnchor="middle"
            fill="#facc15"
            fontSize={resolvedMatra === 'Polri' ? '9.5' : '11'}
            fontWeight="700"
            fontFamily="Oswald, sans-serif"
            letterSpacing={resolvedMatra === 'Polri' ? '1.8' : '2.5'}
          >
            {resolvedMatra === 'Polri' ? 'POLRI' : 'TNI'}
          </text>
          {Array.from({ length: count }).map((_, idx) => {
            const y = startY + idx * spacing;
            const drop = 19;
            return (
              <path
                key={idx}
                d={`M16,${y} L50,${y + drop} L84,${y} L84,${y + thickness} L50,${y + drop + thickness} L16,${y + thickness} Z`}
                fill={fillUrl}
                stroke={strokeClr}
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent rank-sheen-sweep" />
      </div>
    );
  }

  // 2. Horizontal Tamtama bars (Praka, Pratu, Prada)
  if (isHorizontalBar) {
    const count = code === 'praka' ? 3 : code === 'pratu' ? 2 : 1;
    const barH = count === 3 ? 10 : 12;
    const gap = count === 3 ? 5.5 : 7;
    const totalH = count * barH + (count - 1) * gap;
    const startY = 26 + (50 - totalH) / 2;

    return (
      <div
        className={`${dims} relative rounded-sm overflow-hidden shrink-0 select-none shadow-sm`}
        title={`Tanda pangkat ${pangkat}`}
        aria-label={`Tanda pangkat ${pangkat}`}
      >
        <svg key={code} viewBox="0 0 110 86" className="w-full h-full block">
          <defs>
            <linearGradient id={clothId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={resolvedMatra === 'Polri' ? '#3d3524' : '#1e5128'} />
              <stop offset="100%" stopColor={resolvedMatra === 'Polri' ? '#201b11' : '#0d2614'} />
            </linearGradient>
            <linearGradient id={redId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f87171" />
              <stop offset="50%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
          </defs>
          <rect
            x="5"
            y="5"
            width="100"
            height="76"
            rx="4"
            fill={`url(#${clothId})`}
            stroke="#e5e7eb"
            strokeWidth="3.5"
          />
          <text
            x="55"
            y="22"
            textAnchor="middle"
            fill="#facc15"
            fontSize={resolvedMatra === 'Polri' ? '9.5' : '11'}
            fontWeight="700"
            fontFamily="Oswald, sans-serif"
            letterSpacing={resolvedMatra === 'Polri' ? '1.8' : '3'}
          >
            {resolvedMatra === 'Polri' ? 'POLRI' : 'TNI'}
          </text>
          {Array.from({ length: count }).map((_, idx) => {
            const y = startY + idx * (barH + gap);
            return (
              <rect
                key={idx}
                x="14"
                y={y}
                width="82"
                height={barH}
                rx="2"
                fill={`url(#${redId})`}
                stroke="#5f0f0f"
                strokeWidth="1"
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent rank-sheen-sweep" />
      </div>
    );
  }

  // 3. Vertical Shoulder Board (Epaulet): Pati, Pamen, Pama, Peltu/Pelda, Taruna, RI-1
  const borderColor = isPati
    ? '#ef4444'
    : isTaruna
      ? '#c2410c'
      : isPamen || isPama
        ? '#e5e7eb'
        : '#e5e7eb';

  return (
    <div
      className={`${dims} relative rounded-sm overflow-hidden shrink-0 select-none shadow-md`}
      title={`Tanda pangkat ${pangkat}`}
      aria-label={`Tanda pangkat ${pangkat}`}
    >
      <svg key={code} viewBox="0 0 80 132" className="w-full h-full block">
        <defs>
          <linearGradient id={clothId} x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0%"
              stopColor={
                code === 'ri1'
                  ? '#2c1818'
                  : resolvedMatra === 'TNI AL'
                    ? '#122947'
                    : resolvedMatra === 'TNI AU'
                      ? '#193b5c'
                      : resolvedMatra === 'Polri'
                        ? '#3e3524'
                        : isTaruna
                          ? '#1d4628'
                          : '#21582d'
              }
            />
            <stop
              offset="60%"
              stopColor={
                code === 'ri1'
                  ? '#1a0e0e'
                  : resolvedMatra === 'TNI AL'
                    ? '#0b1a30'
                    : resolvedMatra === 'TNI AU'
                      ? '#10263d'
                      : resolvedMatra === 'Polri'
                        ? '#282217'
                        : isTaruna
                          ? '#112e19'
                          : '#133a1d'
              }
            />
            <stop
              offset="100%"
              stopColor={
                code === 'ri1'
                  ? '#0f0808'
                  : resolvedMatra === 'TNI AL'
                    ? '#07101f'
                    : resolvedMatra === 'TNI AU'
                      ? '#0a1829'
                      : resolvedMatra === 'Polri'
                        ? '#17130c'
                        : isTaruna
                          ? '#0a1f10'
                          : '#0a2210'
              }
            />
          </linearGradient>
          <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff7cc" />
            <stop offset="45%" stopColor="#facc15" />
            <stop offset="85%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
          <pattern
            id={weaveId}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="6"
              stroke="#ffffff"
              strokeOpacity="0.045"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {/* Trapezoid Epaulet Base */}
        <polygon
          points="10,4 70,4 76,128 4,128"
          fill={`url(#${clothId})`}
          stroke={borderColor}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <polygon points="10,4 70,4 76,128 4,128" fill={`url(#${weaveId})`} />

        {/* Subtle Inner Gold Piping for Pamen / Pama / Taruna */}
        {(isPamen || isPama) && (
          <polygon
            points="13,7 67,7 72,124 8,124"
            fill="none"
            stroke="#d4af37"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        )}

        {/* Top Brass Epaulet Button */}
        <circle
          cx="40"
          cy="14"
          r="4.5"
          fill={`url(#${goldId})`}
          stroke="#714407"
          strokeWidth="0.9"
        />

        {/* Perwira Tinggi Stars */}
        {code === 'ri1' && (
          <>
            <GoldStar cx={40} cy={42} r={14} goldId={goldId} />
            <GoldStar cx={40} cy={72} r={14} goldId={goldId} />
            <GoldStar cx={24} cy={100} r={11} goldId={goldId} />
            <GoldStar cx={56} cy={100} r={11} goldId={goldId} />
          </>
        )}
        {code === 'jenderal' &&
          [32, 54, 76, 98].map((y) => (
            <GoldStar key={y} cx={40} cy={y} r={10.5} goldId={goldId} />
          ))}
        {code === 'letjen' &&
          [40, 66, 92].map((y) => (
            <GoldStar key={y} cx={40} cy={y} r={11.5} goldId={goldId} />
          ))}
        {code === 'mayjen' &&
          [48, 82].map((y) => (
            <GoldStar key={y} cx={40} cy={y} r={12.5} goldId={goldId} />
          ))}
        {code === 'brigjen' && <GoldStar cx={40} cy={65} r={14} goldId={goldId} />}

        {/* Perwira Menengah Melati */}
        {code === 'kolonel' &&
          [38, 66, 94].map((y) => (
            <Melati key={y} cx={40} cy={y} r={11} goldId={goldId} />
          ))}
        {code === 'letkol' &&
          [48, 82].map((y) => (
            <Melati key={y} cx={40} cy={y} r={12} goldId={goldId} />
          ))}
        {code === 'mayor' && <Melati cx={40} cy={66} r={13} goldId={goldId} />}

        {/* Perwira Pertama Gold Bars (Letda / Lettu / Kapten) */}
        {isPama &&
          Array.from({
            length: code === 'kapten' ? 3 : code === 'lettu' ? 2 : 1,
          }).map((_, idx, arr) => {
            const barH = 15;
            const gap = 9;
            const totalH = arr.length * barH + (arr.length - 1) * gap;
            const startY = 66 - totalH / 2;
            const y = startY + idx * (barH + gap);
            return (
              <g key={idx}>
                <rect
                  x="14"
                  y={y}
                  width="52"
                  height={barH}
                  rx="2.5"
                  fill={`url(#${goldId})`}
                  stroke="#714407"
                  strokeWidth="1.1"
                />
                <line
                  x1="17"
                  y1={y + 3.2}
                  x2="63"
                  y2={y + 3.2}
                  stroke="#fffbeb"
                  strokeOpacity="0.65"
                  strokeWidth="1.4"
                />
              </g>
            );
          })}

        {/* Bintara Tinggi (Peltu / Pelda) — Kartika ornament + 2 or 1 non-overlapping upward chevrons */}
        {(code === 'peltu' || code === 'pelda') && (
          <g>
            <KartikaOrnament cx={40} cy={38} goldId={goldId} />
            <path
              d="M19,77 L40,62 L61,77 L61,85 L40,70 L19,85 Z"
              fill={`url(#${goldId})`}
              stroke="#714407"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            {code === 'peltu' && (
              <path
                d="M19,93 L40,78 L61,93 L61,101 L40,86 L19,101 Z"
                fill={`url(#${goldId})`}
                stroke="#714407"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
            )}
          </g>
        )}

        {/* Taruna Akademi Militer (Capratar / Sertar / Sermatutar) — Upward Chevrons + Crimson Band */}
        {isTaruna && (
          <g>
            <rect x="9" y="25" width="62" height="5" fill="#b91c1c" opacity="0.85" />
            {Array.from({
              length: code === 'sermatutar' ? 3 : code === 'sertar' ? 2 : 1,
            }).map((_, idx, arr) => {
              const totalH = arr.length * 10 + (arr.length - 1) * 7;
              const startY = 70 - totalH / 2;
              const y = startY + idx * 17;
              return (
                <path
                  key={idx}
                  d={`M18,${y + 9} L40,${y} L62,${y + 9} L62,${y + 16} L40,${y + 7} L18,${y + 16} Z`}
                  fill={`url(#${goldId})`}
                  stroke="#714407"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />
              );
            })}
          </g>
        )}

        {/* Bottom Command Trim */}
        <text
          x="40"
          y="120"
          textAnchor="middle"
          fill="#facc15"
          fontSize={isTaruna ? '8.5' : '9.5'}
          fontWeight="700"
          fontFamily="Oswald, sans-serif"
          letterSpacing={isTaruna ? '1.5' : '1.6'}
          opacity="0.95"
        >
          {code === 'ri1'
            ? 'RI-1'
            : isTaruna
              ? resolvedMatra === 'TNI AL'
                ? 'AAL'
                : resolvedMatra === 'TNI AU'
                  ? 'AAU'
                  : resolvedMatra === 'Polri'
                    ? 'AKPOL'
                    : 'AKMIL'
              : resolvedMatra === 'TNI AL'
                ? 'TNI AL'
                : resolvedMatra === 'TNI AU'
                  ? 'TNI AU'
                  : resolvedMatra === 'Polri'
                    ? 'POLRI'
                    : 'TNI'}
        </text>
      </svg>

      {/* Smooth Diagonal Metallic Sheen Animation */}
      <div className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent rank-sheen-sweep" />
    </div>
  );
}
