import Link from "next/link";

/**
 * Brand lockup: the Luminelle emblem + the "Luminelle Beauty House" wordmark.
 */
export function Wordmark({
  href = "/",
  logoHeight = 40,
  showText = true,
}: {
  href?: string;
  logoHeight?: number;
  showText?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label="Luminelle Beauty House"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        textDecoration: "none",
        color: "inherit",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        style={{ height: logoHeight, width: "auto", display: "block", flexShrink: 0 }}
      />
      {showText && (
        <span
          style={{
            fontFamily: "var(--font-unbounded), sans-serif",
            fontWeight: 500,
            fontSize: "0.95rem",
            letterSpacing: "0.02em",
            lineHeight: 1.05,
          }}
        >
          Luminelle Beauty House
        </span>
      )}
    </Link>
  );
}
