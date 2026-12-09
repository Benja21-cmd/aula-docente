import type { NivelId } from "@/data/niveles";

/**
 * Ilustración propia de cada nivel, plana y con los colores del sistema. Hace de portada de la
 * tarjeta mientras no haya una foto; para usar fotos basta con definir `foto` en el nivel.
 */
const TINTA = "var(--foreground)";
const BLANCO = "var(--card)";
const NARANJA = "var(--highlight)";

const serif = { fontFamily: '"Source Serif 4", Georgia, serif', fontWeight: 600 } as const;

function Parvularia() {
  return (
    <>
      <g transform="rotate(-6 82 108)">
        <rect
          x="56"
          y="84"
          width="52"
          height="52"
          rx="8"
          fill={BLANCO}
          stroke={TINTA}
          strokeWidth="3"
        />
        <text x="82" y="121" textAnchor="middle" fontSize="30" fill={TINTA} style={serif}>
          A
        </text>
      </g>
      <g transform="rotate(5 142 108)">
        <rect
          x="116"
          y="84"
          width="52"
          height="52"
          rx="8"
          fill={NARANJA}
          stroke={TINTA}
          strokeWidth="3"
        />
        <text x="142" y="121" textAnchor="middle" fontSize="30" fill={BLANCO} style={serif}>
          B
        </text>
      </g>
      <g transform="rotate(-3 112 56)">
        <rect
          x="86"
          y="32"
          width="52"
          height="52"
          rx="8"
          fill="var(--sky)"
          stroke={TINTA}
          strokeWidth="3"
        />
        <text x="112" y="69" textAnchor="middle" fontSize="30" fill={TINTA} style={serif}>
          C
        </text>
      </g>
      <polygon
        points="196,24 201,38 216,38 204,47 208,61 196,53 184,61 188,47 176,38 191,38"
        fill={NARANJA}
      />
      <circle cx="40" cy="48" r="6" fill={BLANCO} />
    </>
  );
}

function Basica() {
  return (
    <>
      <path
        d="M100 46 C100 30 140 30 140 46"
        fill="none"
        stroke={TINTA}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="74"
        y="42"
        width="92"
        height="94"
        rx="26"
        fill={NARANJA}
        stroke={TINTA}
        strokeWidth="3"
      />
      <rect
        x="88"
        y="90"
        width="64"
        height="38"
        rx="12"
        fill="var(--highlight-soft)"
        stroke={TINTA}
        strokeWidth="3"
      />
      <line
        x1="100"
        y1="106"
        x2="140"
        y2="106"
        stroke={TINTA}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="86" y="56" width="68" height="18" rx="9" fill={BLANCO} opacity="0.35" />
      <g transform="rotate(24 190 90)">
        <rect
          x="180"
          y="40"
          width="20"
          height="82"
          rx="3"
          fill="var(--sun)"
          stroke={TINTA}
          strokeWidth="3"
        />
        <polygon
          points="180,122 200,122 190,142"
          fill={BLANCO}
          stroke={TINTA}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect
          x="180"
          y="40"
          width="20"
          height="14"
          fill="var(--rose)"
          stroke={TINTA}
          strokeWidth="3"
        />
      </g>
      <circle cx="40" cy="40" r="12" fill="var(--sun)" />
    </>
  );
}

function Media() {
  return (
    <>
      <rect x="30" y="22" width="180" height="104" rx="10" fill={TINTA} />
      <rect
        x="30"
        y="22"
        width="180"
        height="104"
        rx="10"
        fill="none"
        stroke="var(--highlight)"
        strokeWidth="5"
      />
      <text x="120" y="64" textAnchor="middle" fontSize="24" fill={BLANCO} style={serif}>
        a² + b² = c²
      </text>
      <path
        d="M62 108 L62 80 L100 108 Z"
        fill="none"
        stroke={BLANCO}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M150 108 q10 -30 20 0 q10 30 20 0"
        fill="none"
        stroke={BLANCO}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect
        x="52"
        y="126"
        width="136"
        height="9"
        rx="3"
        fill="var(--highlight-soft)"
        stroke={TINTA}
        strokeWidth="2"
      />
    </>
  );
}

function Especial() {
  return (
    <>
      <rect
        x="108"
        y="46"
        width="64"
        height="64"
        rx="10"
        fill={BLANCO}
        stroke={TINTA}
        strokeWidth="3"
      />
      <circle cx="116" cy="78" r="16" fill="var(--lilac)" stroke={TINTA} strokeWidth="3" />
      <rect x="104" y="60" width="14" height="36" fill="var(--lilac)" />
      <rect
        x="44"
        y="46"
        width="64"
        height="64"
        rx="10"
        fill={NARANJA}
        stroke={TINTA}
        strokeWidth="3"
      />
      <circle cx="116" cy="78" r="13" fill={NARANJA} stroke={TINTA} strokeWidth="3" />
      <rect x="100" y="66" width="12" height="24" fill={NARANJA} />
      <path
        d="M196 34 c-8 -12 -26 -2 -16 12 l16 16 l16 -16 c10 -14 -8 -24 -16 -12 z"
        fill="var(--rose-ink)"
        transform="translate(0 -8) scale(0.8) translate(50 14)"
      />
      <circle cx="40" cy="30" r="5" fill={BLANCO} />
    </>
  );
}

function Tp() {
  const dientes = (n: number, r0: number, largo: number, ancho: number) =>
    Array.from({ length: n }, (_, k) => (
      <rect
        key={k}
        x={-ancho / 2}
        y={-(r0 + largo)}
        width={ancho}
        height={largo + 4}
        rx="2"
        transform={`rotate(${(360 / n) * k})`}
      />
    ));
  return (
    <>
      <g transform="translate(96 82)" fill={TINTA}>
        {dientes(8, 34, 14, 14)}
        <circle r="38" />
        <circle r="14" fill="var(--highlight-soft)" />
      </g>
      <g transform="translate(164 50)" fill={NARANJA} stroke={TINTA} strokeWidth="2.5">
        {dientes(6, 20, 10, 10)}
        <circle r="23" />
        <circle r="8" fill="var(--highlight-soft)" />
      </g>
      <g transform="translate(176 112) rotate(-30)">
        <rect
          x="-26"
          y="-5"
          width="52"
          height="10"
          rx="5"
          fill={BLANCO}
          stroke={TINTA}
          strokeWidth="3"
        />
        <circle cx="-26" cy="0" r="9" fill={BLANCO} stroke={TINTA} strokeWidth="3" />
        <rect x="-35" y="-3" width="9" height="6" fill="var(--highlight-soft)" />
      </g>
    </>
  );
}

function Epja() {
  return (
    <>
      <circle cx="176" cy="44" r="24" fill="var(--sun)" />
      <circle cx="190" cy="36" r="22" fill="var(--rose)" />
      <circle cx="52" cy="36" r="3" fill={BLANCO} />
      <circle cx="84" cy="22" r="2.5" fill={BLANCO} />
      <circle cx="118" cy="40" r="3.5" fill={BLANCO} />
      <circle cx="38" cy="74" r="2.5" fill={BLANCO} />
      <path
        d="M120 100 C98 86 66 86 40 94 L40 130 C66 122 98 122 120 136 Z"
        fill={BLANCO}
        stroke={TINTA}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M120 100 C142 86 174 86 200 94 L200 130 C174 122 142 122 120 136 Z"
        fill="var(--highlight-soft)"
        stroke={TINTA}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M56 104 C72 100 90 102 108 110 M56 116 C72 112 90 114 108 122"
        fill="none"
        stroke={TINTA}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </>
  );
}

function Indigena() {
  return (
    <>
      <circle cx="184" cy="38" r="15" fill={NARANJA} />
      <path d="M18 126 L88 46 L150 126 Z" fill="var(--mint-ink)" />
      <path
        d="M96 126 L162 62 L232 126 Z"
        fill={BLANCO}
        stroke={TINTA}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M143 78 L162 62 L181 80 L170 76 L162 84 L154 76 Z" fill="var(--mint)" />
      <line
        x1="10"
        y1="126"
        x2="230"
        y2="126"
        stroke={TINTA}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M40 140 q8 -8 16 0 t16 0 t16 0"
        fill="none"
        stroke={TINTA}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.5"
      />
    </>
  );
}

const ARTE: Record<NivelId, () => React.JSX.Element> = {
  parvularia: Parvularia,
  basica: Basica,
  media: Media,
  especial: Especial,
  tp: Tp,
  epja: Epja,
  indigena: Indigena,
};

export function NivelArte({ id, className = "" }: { id: NivelId; className?: string }) {
  const Dibujo = ARTE[id];
  return (
    <svg
      viewBox="0 0 240 150"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <Dibujo />
    </svg>
  );
}
