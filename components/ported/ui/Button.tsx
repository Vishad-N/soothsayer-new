import { LinkButton } from "../../ui/Button";
import { KeycapButton } from "../../ui/KeycapButton";

/** This site's buttons for the ported pages: the keycap on dark bands, the cyan button, or an outline on dark. */
export function Button({ href, kind = "solid", children }: { href: string; kind?: "solid" | "sky" | "line"; children: string }) {
  if (kind === "line") return <LinkButton href={href} variant="outline-dark" arrow={false}>{children}</LinkButton>;
  if (kind === "solid") return <LinkButton href={href} arrow={false}>{children}</LinkButton>;
  return <KeycapButton href={href} fullWidthMobile>{children}</KeycapButton>;
}
