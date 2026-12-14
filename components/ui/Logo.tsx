/**
 * The company logo on dark backgrounds: white "Soothsayer", blue "analytics". Made from the original
 * high-resolution artwork in several widths, so the browser never has to shrink a large file itself,
 * which leaves the thin lettering jagged.
 */
const WIDTHS = [180, 240, 360, 480, 660];
const file = (w: number) => `/images/site/soothsayer-logo-${w}.webp`;

export function Logo({ sizes, className, eager }: { sizes: string; className: string; eager?: boolean }) {
  return (
    <img
      src={file(360)}
      srcSet={WIDTHS.map((w) => `${file(w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={660}
      height={178}
      alt="Soothsayer Analytics"
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={`h-auto ${className}`}
    />
  );
}
