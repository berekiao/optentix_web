import type { ShapeKind } from "./shapes";

// Encombrement approximatif [largeur, hauteur] de chaque forme à l'échelle 1.
export const EXTENTS: Record<ShapeKind, [number, number]> = {
  code: [2.1, 1.05],
  braces: [1.7, 1.35],
  flower: [2.45, 2.45],
  cursor: [1.55, 2.15],
  ring: [2.6, 2.6],
  bubbles: [3.05, 2.65],
  phone: [1.65, 2.65],
};
