/** Gráfica decorativa: una curva, su recta tangente en el máximo y un área bajo la curva. */
export function GraficaHero({ className }: { className?: string }) {
  const curva = "M30 300 C 120 40, 200 40, 250 200 S 380 360, 450 90";
  return (
    <svg
      viewBox="0 0 480 380"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <clipPath id="franja">
          <rect x="300" y="0" width="125" height="340" />
        </clipPath>
      </defs>

      {/* ejes */}
      <path
        d="M20 330 H465 M40 350 V20"
        stroke="#ECEAE3"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* área bajo la curva (integral) */}
      <path
        d={`${curva} L450 330 L30 330 Z`}
        fill="#2E7D5B"
        fillOpacity="0.38"
        clipPath="url(#franja)"
        className="cec-fade"
        style={{ "--d": "1300ms" } as React.CSSProperties}
      />

      {/* la curva */}
      <path
        d={curva}
        stroke="#9FD4B3"
        strokeWidth="2.25"
        strokeLinecap="round"
        pathLength={1}
        className="cec-draw"
        style={{ "--d": "250ms" } as React.CSSProperties}
      />

      {/* recta tangente en el máximo */}
      <path
        d="M85 90 H262"
        stroke="#ECEAE3"
        strokeOpacity="0.7"
        strokeWidth="1.25"
        pathLength={1}
        className="cec-draw"
        style={{ "--d": "1050ms" } as React.CSSProperties}
      />
      <path
        d="M170 96 V330"
        stroke="#ECEAE3"
        strokeOpacity="0.25"
        strokeDasharray="3 5"
        className="cec-fade"
        style={{ "--d": "1250ms" } as React.CSSProperties}
      />
      <circle
        cx="170"
        cy="90"
        r="5"
        fill="#0A0B0A"
        stroke="#9FD4B3"
        strokeWidth="2"
        className="cec-fade"
        style={{ "--d": "1150ms" } as React.CSSProperties}
      />

      {/* etiquetas */}
      <g
        className="cec-fade font-heading italic"
        style={{ "--d": "1400ms" } as React.CSSProperties}
        fill="#ECEAE3"
      >
        <text x="182" y="74" fontSize="17" fillOpacity="0.85">
          f′(a) = 0
        </text>
        <text x="412" y="70" fontSize="17" fill="#9FD4B3">
          f(x)
        </text>
        <text x="318" y="368" fontSize="16" fillOpacity="0.75">
          ∫ f(x) dx
        </text>
        <text x="165" y="352" fontSize="15" fillOpacity="0.55">
          a
        </text>
      </g>
    </svg>
  );
}
