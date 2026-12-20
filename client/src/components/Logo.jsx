// QuickStay logo: roofline over a rising sun + lowercase wordmark.
// Text and roof follow `currentColor` (set a text colour on the parent or via className);
// the sun and the full stop stay clay.
const CLAY = "#c2410c";

export const LogoMark = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 48 48" className={`shrink-0 ${className}`} aria-hidden="true">
    <path d="M8 21L24 9l16 12" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 37a10 10 0 0 1 20 0z" fill={CLAY} />
    <path d="M7 38.5h34" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
  </svg>
);

const Logo = ({ className = "" }) => (
  <span className={`inline-flex items-center gap-2 ${className}`}>
    <LogoMark className="w-8 h-8" />
    <span className="font-medium text-[26px] leading-none tracking-[-0.035em]">
      quickstay<span style={{ color: CLAY }}>.</span>
    </span>
  </span>
);

export default Logo;
