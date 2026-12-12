import { SignalEdge } from "../ui/SignalEdge";

const SURFACE = { white: "#ffffff", mist: "var(--mist)", ink: "var(--ink)", deep: "var(--deep)", steel: "var(--steel)" };

/** This site's signal lines on the join above a section of the `to` colour. */
export function Divider({ to }: { to: keyof typeof SURFACE }) {
  return (
    <div className="sm-edge">
      <SignalEdge color={SURFACE[to]} />
    </div>
  );
}
