type Props = { size?: number };

export default function Logo({ size = 48 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Moon Scan"
    >
      <defs>
        <linearGradient id="moon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d9c2ff" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="42" fill="url(#moon)" />
      <circle cx="64" cy="40" r="34" fill="#0b0614" />
    </svg>
  );
}
