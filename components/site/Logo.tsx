/** The real Daily Grind logo (brand SVG) as a CSS mask, so it follows currentColor. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Daily Grind"
      className={`logo-mask ${className}`}
    />
  );
}
