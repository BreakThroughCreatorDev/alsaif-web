/**
 * "Made in Oman" badge. Placeholder drawing: replace with the official mark
 * once Al Saif supplies the logo files (requirements: content checklist).
 */
export function MadeInOmanBadge({ className = "size-28", label = "Made in Oman" }: { className?: string; label?: string }) {
  const ar = /[؀-ۿ]/.test(label);
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={label}>
      <circle cx="60" cy="60" r="58" fill="#0B5D4B" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="#9AB75A" strokeWidth="2" />
      <circle cx="60" cy="60" r="44" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="2 3" opacity=".6" />
      {ar ? (
        <>
          <text x="60" y="56" textAnchor="middle" fontWeight="700" fontSize="17" fill="#cde3a6" fontFamily="var(--font-tajawal), sans-serif">
            صُنع في
          </text>
          <text x="60" y="82" textAnchor="middle" fontWeight="800" fontSize="24" fill="#fff" fontFamily="var(--font-tajawal), sans-serif">
            عُمان
          </text>
        </>
      ) : (
        <>
          <text x="60" y="54" textAnchor="middle" fontWeight="700" fontSize="12" fill="#cde3a6" letterSpacing="1.5" fontFamily="var(--font-outfit), sans-serif">
            MADE IN
          </text>
          <text x="60" y="76" textAnchor="middle" fontWeight="800" fontSize="22" fill="#fff" letterSpacing="1" fontFamily="var(--font-outfit), sans-serif">
            OMAN
          </text>
        </>
      )}
    </svg>
  );
}
