/** Simple geometric HK monogram. H in current colour, K in the accent. */
export default function Monogram({ size = 36, className = '', accent = 'var(--color-flare)' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="HK monogram"
    >
      <rect
        x="0.9"
        y="0.9"
        width="38.2"
        height="38.2"
        rx="3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.5"
      />
      <path
        d="M10 11 V29 M10 20 H18.5 M18.5 11 V29"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="square"
      />
      <path
        d="M24.5 11 V29 M31 11 L24.5 20 L31 29"
        stroke={accent}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="square"
      />
    </svg>
  )
}
