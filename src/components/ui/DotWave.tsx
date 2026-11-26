/**
 * The brochure's soft halftone dot-wave motif, drawn as an SVG on the server.
 */
export function DotWave({
  width = 600,
  height = 400,
  color = "#9AB75A",
  opacity = 0.35,
  amplitude = 0.25,
  middle = 0.5,
  className = "",
}: {
  width?: number;
  height?: number;
  color?: string;
  opacity?: number;
  amplitude?: number;
  middle?: number;
  className?: string;
}) {
  const step = 16;
  const dots: { x: number; y: number; r: number }[] = [];
  for (let x = 0; x <= width; x += step) {
    const center = height * middle + Math.sin((x / width) * Math.PI * 2.2 + 0.6) * height * amplitude;
    for (let y = 0; y <= height; y += step) {
      const f = 1 - Math.abs(y - center) / (height * 0.32);
      if (f <= 0) continue;
      const r = step * 0.36 * Math.pow(f, 1.3);
      if (r > 0.5) dots.push({ x, y, r: Math.round(r * 100) / 100 });
    }
  }
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
    >
      <g fill={color} opacity={opacity}>
        {dots.map((d) => (
          <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r={d.r} />
        ))}
      </g>
    </svg>
  );
}
