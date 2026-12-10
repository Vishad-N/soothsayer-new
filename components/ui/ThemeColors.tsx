"use client";

import { createContext } from "react";

/**
 * Colour overrides for the two pieces that paint from JavaScript and so cannot follow CSS tokens:
 * the keycap button and the helix behind the closing call to action. Empty means the site's cyan.
 */
export type ThemeColors = {
  keycap?: { cap: string; light: string; lightA: string; lightC: string; label: string };
  helix?: { far: string; cyan: string; warm: string; hot: string; strand: string; halo: string; haze: string };
};

export const ThemeColorsContext = createContext<ThemeColors>({});
