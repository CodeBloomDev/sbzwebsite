import { project } from "./projection";

export const dubai = project(25.2, 55.3);
// Placeholder locations pending client confirmation. Each pin marks the middle of a region.
export const locations = [
  { name: "North America", side: "below", ...project(41, -98) },
  { name: "Europe", side: "above", ...project(50, 11) },
  { name: "MENA", side: "left", ...project(26, 24) },
  { name: "Far East", side: "rightCentered", ...project(37, 111) },
  { name: "Indian Subcontinent", side: "right", ...project(22, 79) },
  { name: "Central Asia", side: "above", ...project(46, 67) },
  { name: "Africa", side: "left", ...project(-1, 21) },
] as const;
