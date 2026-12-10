"use client";

import { ThemeColorsContext, type ThemeColors } from "../../ui/ThemeColors";

const COLORS: ThemeColors = {
  keycap: { cap: "#3d0f4f", light: "#d6a758", lightA: "#b07b36", lightC: "#f8e68a", label: "#fbf0d4" },
  helix: { far: "#451058", cyan: "#a65cc2", warm: "#ebbd68", hot: "#f8e68a", strand: "#d6a758", halo: "#d6a758", haze: "#3d0f4f" },
};

/** Everything inside takes the AuGENT palette (see `.au` in globals.css). */
export function AugentTheme({ children }: { children: React.ReactNode }) {
  return (
    <ThemeColorsContext.Provider value={COLORS}>
      <div className="au">{children}</div>
    </ThemeColorsContext.Provider>
  );
}
