/** A deterministic ragged paper edge, filled with the colour of the section below. */
const points = Array.from({ length: 121 }, (_, i) => {
  const y = 12 + Math.sin(i * 2.3) * 4 + Math.sin(i * 0.71) * 4 + ((i * 37) % 11) * 0.7 - 3;
  return `L${i * 12} ${y.toFixed(1)}`;
}).join(" ");

export function TornEdge({ className = "" }: { className?: string }) {
  return (
    <svg className={`torn ${className}`} viewBox="0 0 1440 28" preserveAspectRatio="none" aria-hidden focusable="false">
      <path d={`M0 28 ${points} L1440 28 Z`} />
    </svg>
  );
}
