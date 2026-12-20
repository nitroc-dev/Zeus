import type { GodId } from "@/types";

// One line mark per god, drawn on a shared 24px grid so they read as a set.
export const GOD_PATHS: Record<GodId, string[]> = {
  // Zeus: the thunderbolt
  zeus: ["M13.5 2.5 5 13.5h6l-1.5 8L19 9.5h-6.5l1-7Z"],
  // Helios: the sun, long rays on the axes and short ones on the diagonals
  helios: [
    "M12 7.75a4.25 4.25 0 1 0 0 8.5 4.25 4.25 0 1 0 0-8.5Z",
    "M18.6 12H22M16.67 16.67l1.55 1.55M12 18.6V22M7.33 16.67l-1.55 1.55M5.4 12H2M7.33 7.33 5.78 5.78M12 5.4V2M16.67 7.33l1.55-1.55",
  ],
  // Iris: the rainbow, three nested arcs
  iris: [
    "M3 18a9 9 0 0 1 18 0",
    "M6.5 18a5.5 5.5 0 0 1 11 0",
    "M10 18a2 2 0 0 1 4 0",
  ],
  // Hecate: the key, drawn corner to corner
  hecate: [
    "M7.5 12a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9Z",
    "M10.7 13.3 21 3M17.5 6.5l3 3M14.5 9.5l2.25 2.25",
  ],
};
