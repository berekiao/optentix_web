import * as THREE from "three";
import { FontLoader, type Font } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import fredoka from "./fonts/fredoka-bold.typeface.json";

export const COLORS = {
  sky: "#8db3ff",
  pink: "#f59cf2",
  lime: "#c4f04f",
  yellow: "#f6f04e",
  violet: "#8f7bff",
  white: "#f1f1f1",
} as const;

export type ColorName = keyof typeof COLORS;
export type ShapeKind = "code" | "braces" | "flower" | "phone" | "cursor" | "bubbles" | "ring";

const cache = new Map<string, THREE.BufferGeometry>();
function memo(key: string, build: () => THREE.BufferGeometry) {
  let geo = cache.get(key);
  if (!geo) {
    geo = build();
    cache.set(key, geo);
  }
  return geo;
}

let font: Font | null = null;
function getFont() {
  font ??= new FontLoader().parse(fredoka as never);
  return font;
}

const PUFF = {
  depth: 0.22,
  bevelEnabled: true,
  bevelThickness: 0.32,
  bevelSize: 0.14,
  bevelSegments: 14,
  curveSegments: 48,
};

function finish(geo: THREE.BufferGeometry) {
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

export function textGeometry(text: string, size = 1) {
  return memo(`text:${text}:${size}`, () =>
    finish(
      new TextGeometry(text, {
        font: getFont(),
        size,
        depth: 0.18 * size,
        curveSegments: 24,
        bevelEnabled: true,
        bevelThickness: 0.2 * size,
        bevelSize: 0.06 * size,
        bevelSegments: 12,
      }),
    ),
  );
}

export function letterAdvance(char: string, size = 1) {
  const glyph = (fredoka as { glyphs: Record<string, { ha: number }> }).glyphs[char];
  return ((glyph?.ha ?? 600) / 1000) * size;
}

function roundedPolygon(points: [number, number][], radius: number) {
  const shape = new THREE.Shape();
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const [px, py] = points[(i - 1 + n) % n];
    const [cx, cy] = points[i];
    const [nx, ny] = points[(i + 1) % n];
    const d1 = Math.hypot(cx - px, cy - py);
    const d2 = Math.hypot(nx - cx, ny - cy);
    const r1 = Math.min(radius, d1 / 2) / d1;
    const r2 = Math.min(radius, d2 / 2) / d2;
    const ax = cx + (px - cx) * r1;
    const ay = cy + (py - cy) * r1;
    const bx = cx + (nx - cx) * r2;
    const by = cy + (ny - cy) * r2;
    if (i === 0) shape.moveTo(ax, ay);
    else shape.lineTo(ax, ay);
    shape.quadraticCurveTo(cx, cy, bx, by);
  }
  shape.closePath();
  return shape;
}

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export function flowerGeometry(petals = 6) {
  return memo(`flower:${petals}`, () => {
    const shape = new THREE.Shape();
    const steps = 480;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const k = Math.pow((1 + Math.cos(petals * t)) / 2, 1.4);
      const r = 0.42 + 0.58 * k;
      if (i === 0) shape.moveTo(r * Math.cos(t), r * Math.sin(t));
      else shape.lineTo(r * Math.cos(t), r * Math.sin(t));
    }
    return finish(new THREE.ExtrudeGeometry(shape, { ...PUFF, curveSegments: 12 }));
  });
}

export function cursorGeometry() {
  return memo("cursor", () => {
    const pts: [number, number][] = [
      [0, 0],
      [0, -1.55],
      [0.4, -1.16],
      [0.68, -1.78],
      [0.95, -1.66],
      [0.67, -1.06],
      [1.15, -1.06],
    ];
    return finish(new THREE.ExtrudeGeometry(roundedPolygon(pts, 0.14), PUFF));
  });
}

export function phoneGeometry() {
  return memo("phone", () =>
    finish(new THREE.ExtrudeGeometry(roundedRect(1.15, 2.2, 0.36), { ...PUFF, bevelThickness: 0.26 })),
  );
}

export function phoneScreenGeometry() {
  return memo("phone-screen", () => {
    const geo = new THREE.ExtrudeGeometry(roundedRect(0.98, 1.98, 0.26), {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 4,
      curveSegments: 24,
    });
    return finish(geo);
  });
}

export function ringGeometry() {
  return memo("ring", () => {
    const geo = new THREE.TorusGeometry(0.78, 0.4, 64, 160);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const a = Math.atan2(v.y, v.x);
      const ruffle = 1 + 0.06 * Math.sin(a * 12);
      pos.setXYZ(i, v.x * ruffle, v.y * ruffle, v.z * (1 + 0.04 * Math.sin(a * 12)));
    }
    geo.computeVertexNormals();
    return geo;
  });
}

export const BUBBLES: [number, number, number, number][] = [
  [0, 0, 0, 0.82],
  [-0.78, -0.18, 0.1, 0.62],
  [0.8, -0.1, -0.05, 0.66],
  [-0.3, 0.62, -0.1, 0.58],
  [0.42, 0.58, 0.12, 0.55],
  [0.1, -0.62, 0.2, 0.56],
];
