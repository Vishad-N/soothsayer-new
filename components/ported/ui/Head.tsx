/** Section heading with its short introduction beside it, in this site's heading style. */
export function Head({ title, lede }: { title: string; lede?: string }) {
  return (
    <div className="head">
      <h2 className="h-section">{title}</h2>
      {lede && <p>{lede}</p>}
    </div>
  );
}
