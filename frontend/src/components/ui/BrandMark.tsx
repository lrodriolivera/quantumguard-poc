interface BrandMarkProps {
  className?: string;
  /** Texto alternativo. Vacío cuando el nombre ya está escrito al lado. */
  title?: string;
}

const LATTICE_DOTS: ReadonlyArray<readonly [number, number]> = [
  [8, 82], [13, 66], [23, 34], [28, 18], [24, 82], [34, 50], [39, 34], [44, 18], [45, 66], [50, 50],
  [55, 34], [60, 18], [56, 82], [61, 66], [71, 34], [76, 18], [72, 82], [77, 66], [82, 50], [87, 34],
];

const PATH_DOTS: ReadonlyArray<readonly [number, number]> = [
  [18, 50], [29, 66], [40, 82], [66, 50], [92, 18],
];

/** Símbolo de la marca Postcuántica: retícula de puntos con un recorrido en forma de comprobación. */
export function BrandMark({ className, title = '' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <g fill="#8FA8CB">
        {LATTICE_DOTS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.7" />
        ))}
      </g>
      <polyline
        points="18,50 40,82 92,18"
        fill="none"
        stroke="#1F4E8C"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#1F4E8C">
        {PATH_DOTS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />
        ))}
      </g>
    </svg>
  );
}
