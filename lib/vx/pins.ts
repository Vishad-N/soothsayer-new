/** label, latitude, longitude, label offset x, label offset y: the same offices as the footer's map. */
export type Pin = readonly [string, number, number, number, number];

export const OFFICE_PINS: readonly Pin[] = [
  ["Detroit (HQ)", 42.33, -83.05, -50, -62],
  ["Abu Dhabi", 24.45, 54.38, 46, -46],
  ["Manama", 26.22, 50.58, -24, -70],
  ["Al-Khobar", 26.22, 50.2, -48, 44],
  ["Hyderabad", 17.44, 78.35, 44, 36],
];
