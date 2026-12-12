import styles from "./AvantiqFeature.module.css";

/** The Q of the AvantiQ mark, built from blocks. The last three are its tail, in off white. */
const Q = ["0111110", "1111111", "1100011", "1100011", "1100111", "1111111", "0111110", "0000011"];

/** The blocks fly in, hold as the Q, then scatter again. */
export function AvantiqQ({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="-4 -4 312 356" className={className}>
      {Q.flatMap((row, r) =>
        [...row].map((on, c) =>
          on === "1" ? (
            <rect
              key={`${r}-${c}`}
              className={styles.cell}
              x={c * 44}
              y={r * 44}
              width="40"
              height="40"
              rx="11"
              fill={r === 7 || (r === 4 && c === 4) ? "#fafbf9" : "#1b3f39"}
              style={{ "--dx": `${(c - 3) * 38}px`, "--dy": `${(r - 3.5) * 38}px`, animationDelay: `${(r + c) * 0.07}s`, transformOrigin: `${c * 44 + 20}px ${r * 44 + 20}px` } as React.CSSProperties}
            />
          ) : null,
        ),
      )}
    </svg>
  );
}
