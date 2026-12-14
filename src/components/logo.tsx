type LogoProps = {
  className?: string;
  /** Color de las caras iluminadas */
  claro?: string;
  /** Color de las caras en sombra */
  sombra?: string;
  title?: string;
};

/** Logo isométrico de CEC, redibujado en vectorial. */
export function LogoCEC({
  className,
  claro = "#ECEAE3",
  sombra = "#3A8F68",
  title,
}: LogoProps) {
  return (
    <svg
      viewBox="200 310 1255 1060"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <polygon
        fill={claro}
        points="220,410 372,327 522,410 372,497 372,912 674,1083 674,676 826,590 977,676 826,764 826,1347 220,997"
      />
      <polygon
        fill={sombra}
        points="372,497 522,410 522,826 674,912 674,1083 372,912"
      />
      <polygon
        fill={claro}
        points="1128,826 1128,410 1280,327 1432,410 1280,497 1280,912 977,1083 977,912"
      />
      <polygon
        fill={sombra}
        points="1280,497 1432,410 1432,997 826,1347 826,764 977,676 977,1083 1280,912"
      />
    </svg>
  );
}
