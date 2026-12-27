"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import {
  BUBBLES,
  COLORS,
  cursorGeometry,
  flowerGeometry,
  letterAdvance,
  phoneGeometry,
  phoneScreenGeometry,
  ringGeometry,
  textGeometry,
  type ColorName,
  type ShapeKind,
} from "./shapes";
import { EXTENTS } from "./extents";

/* ---------- pointeur global lissé (indépendant des calques DOM au-dessus du canvas) ---------- */

const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
let pointerBound = false;
function bindPointer() {
  if (pointerBound) return;
  pointerBound = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true },
  );
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- matériau « ballon gonflable » ---------- */

const materials = new Map<string, THREE.MeshPhysicalMaterial>();
function balloon(color: ColorName, transmission = 0) {
  const key = `${color}:${transmission}`;
  let m = materials.get(key);
  if (!m) {
    m = new THREE.MeshPhysicalMaterial({
      color: COLORS[color],
      roughness: 0.22,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      sheen: 1,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color("#ffffff"),
      iridescence: 0.45,
      iridescenceIOR: 1.3,
      transmission,
      thickness: 1.6,
      ior: 1.35,
    });
    materials.set(key, m);
  }
  return m;
}

const screenMaterial = new THREE.MeshPhysicalMaterial({
  color: "#1f1f1f",
  roughness: 0.15,
  clearcoat: 1,
  clearcoatRoughness: 0.05,
});

/* ---------- formes ---------- */

export function Shape({ kind, color, transmission = 0 }: { kind: ShapeKind; color: ColorName; transmission?: number }) {
  const mat = balloon(color, transmission);
  switch (kind) {
    case "code":
      return <mesh geometry={textGeometry("</>")} material={mat} />;
    case "braces":
      return <mesh geometry={textGeometry("{ }")} material={mat} />;
    case "flower":
      return <mesh geometry={flowerGeometry(6)} material={mat} />;
    case "cursor":
      return <mesh geometry={cursorGeometry()} material={mat} />;
    case "ring":
      return <mesh geometry={ringGeometry()} material={mat} />;
    case "phone":
      return (
        <group>
          <mesh geometry={phoneGeometry()} material={mat} />
          <mesh geometry={phoneScreenGeometry()} material={screenMaterial} position={[0, 0, 0.4]} />
          <mesh position={[0, 0.82, 0.45]} material={mat}>
            <capsuleGeometry args={[0.05, 0.22, 8, 16]} />
          </mesh>
        </group>
      );
    case "bubbles":
      return (
        <group>
          {BUBBLES.map(([x, y, z, r], i) => (
            <mesh key={i} position={[x, y, z]} material={mat}>
              <sphereGeometry args={[r, 48, 48]} />
            </mesh>
          ))}
        </group>
      );
  }
}

/* ---------- pièce animée : apparition, flottement, parallaxe souris ---------- */

const easeOutBack = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);

type PieceProps = {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  delay?: number;
  depth?: number;
  hover?: boolean;
  children: ReactNode;
};

function Piece({ position, rotation = [0, 0, 0], scale = 1, delay = 0, depth = 1, hover = false, children }: PieceProps) {
  const ref = useRef<THREE.Group>(null);
  const hovered = useRef(0);
  const target = useRef(0);
  const still = useMemo(() => reducedMotion(), []);

  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const appear = still ? 1 : Math.min(1, Math.max(0, (t - delay) / 1.1));
    hovered.current += (target.current - hovered.current) * Math.min(1, dt * 8);
    g.scale.setScalar(scale * (appear === 0 ? 0.0001 : easeOutBack(appear)) * (1 + hovered.current * 0.15));
    if (still) return;
    g.position.set(
      position[0] + pointer.sx * 0.22 * depth,
      position[1] + pointer.sy * 0.18 * depth + Math.sin(t * 0.9 + delay * 4) * 0.08,
      position[2],
    );
    g.rotation.set(
      rotation[0] + Math.cos(t * 0.45 + delay) * 0.14 - pointer.sy * 0.25,
      rotation[1] + Math.sin(t * 0.5 + delay * 2) * 0.3 + pointer.sx * 0.35 + hovered.current * 0.6,
      rotation[2] + Math.sin(t * 0.35 + delay) * 0.06,
    );
  });

  return (
    <group
      ref={ref}
      position={position}
      rotation={rotation}
      scale={0.0001}
      onPointerOver={hover ? () => (target.current = 1) : undefined}
      onPointerOut={hover ? () => (target.current = 0) : undefined}
    >
      {children}
    </group>
  );
}

function PointerSmoother() {
  useFrame((_, dt) => {
    const k = Math.min(1, dt * 3);
    pointer.sx += (pointer.x - pointer.sx) * k;
    pointer.sy += (pointer.y - pointer.sy) * k;
  });
  return null;
}

/* ---------- scène : canvas monté à l'approche, en pause hors écran ---------- */

function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 6]} intensity={1.6} />
      <directionalLight position={[-6, -2, 3]} intensity={0.5} color="#ffd6fb" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -4]} scale={[12, 3, 1]} />
        <Lightformer form="circle" intensity={4} position={[-5, 2, 4]} scale={3} />
        <Lightformer form="rect" intensity={2} position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[10, 2, 1]} />
        <Lightformer form="ring" intensity={2} color="#ffb8fc" position={[-2, -5, 3]} scale={5} />
        <Lightformer form="ring" intensity={1.5} color="#d4f86a" position={[4, -4, 2]} scale={4} />
      </Environment>
    </>
  );
}

function Stage({ children, className = "", camera = 10 }: { children: ReactNode; className?: string; camera?: number }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    bindPointer();
    const el = wrapper.current!;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setMounted(true), { rootMargin: "400px" });
    const inView = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    near.observe(el);
    inView.observe(el);
    return () => {
      near.disconnect();
      inView.disconnect();
    };
  }, []);

  return (
    <div ref={wrapper} className={className} aria-hidden="true">
      {mounted && (
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, camera], fov: 35 }}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          <Lights />
          <PointerSmoother />
          {children}
        </Canvas>
      )}
    </div>
  );
}

/* ---------- héro ---------- */

type Placement = {
  kind: ShapeKind;
  color: ColorName;
  x: number;
  y: number;
  z?: number;
  s: number;
  r?: [number, number, number];
  d?: number;
};

const HERO_WIDE: Placement[] = [
  { kind: "code", color: "sky", x: -0.8, y: 0.6, s: 1.25, r: [0.2, 0.4, -0.15], d: 0.1 },
  { kind: "flower", color: "yellow", x: 0.82, y: 0.58, s: 1.1, r: [0.3, -0.3, 0.2], d: 0.25 },
  { kind: "phone", color: "pink", x: -0.74, y: -0.52, s: 0.95, r: [0.15, 0.5, 0.3], d: 0.4 },
  { kind: "bubbles", color: "lime", x: 0.8, y: -0.55, s: 0.95, r: [0, 0, 0], d: 0.55 },
  { kind: "cursor", color: "violet", x: 0.5, y: -0.05, z: -1, s: 0.7, r: [0.2, -0.4, 0.25], d: 0.7 },
  { kind: "ring", color: "pink", x: -0.25, y: 0.92, z: -2, s: 0.55, r: [0.9, 0.3, 0], d: 0.85 },
  { kind: "braces", color: "lime", x: -0.42, y: -0.95, z: -1.5, s: 0.7, r: [-0.2, 0.3, 0.1], d: 1 },
];

const HERO_NARROW: Placement[] = [
  { kind: "code", color: "sky", x: -0.55, y: 0.78, s: 0.8, r: [0.2, 0.4, -0.15], d: 0.1 },
  { kind: "flower", color: "yellow", x: 0.62, y: 0.72, s: 0.75, r: [0.3, -0.3, 0.2], d: 0.25 },
  { kind: "phone", color: "pink", x: -0.62, y: -0.78, s: 0.6, r: [0.15, 0.5, 0.3], d: 0.4 },
  { kind: "bubbles", color: "lime", x: 0.6, y: -0.8, s: 0.6, r: [0, 0, 0], d: 0.55 },
];

function ScrollDrift({ children, strength = 2.5 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<THREE.Group>(null);
  const gl = useThree((s) => s.gl);
  useFrame(() => {
    const rect = gl.domElement.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -rect.top / rect.height));
    if (ref.current) {
      ref.current.position.y = progress * strength;
      ref.current.rotation.z = progress * 0.25;
    }
  });
  return <group ref={ref}>{children}</group>;
}

function HeroPieces() {
  const { width, height } = useThree((s) => s.viewport);
  const narrow = width / height < 1;
  const layout = narrow ? HERO_NARROW : HERO_WIDE;
  const unit = Math.min(width / 13.5, height / 6.8);
  return (
    <ScrollDrift>
      {layout.map((p, i) => (
        <Piece
          key={i}
          position={[(p.x * width) / 2, (p.y * height) / 2, p.z ?? 0]}
          rotation={p.r}
          scale={p.s * unit}
          delay={0.3 + (p.d ?? 0)}
          depth={1 + (p.z ?? 0) * -0.3}
        >
          <Shape kind={p.kind} color={p.color} />
        </Piece>
      ))}
    </ScrollDrift>
  );
}

export function HeroScene({ className }: { className?: string }) {
  return (
    <Stage className={className}>
      <HeroPieces />
    </Stage>
  );
}

/* ---------- objet unique (dans un titre, une carte…) ---------- */

export function SingleScene({
  kind,
  color,
  className,
  tilt = [0.2, -0.3, 0.1],
}: {
  kind: ShapeKind;
  color: ColorName;
  className?: string;
  tilt?: [number, number, number];
}) {
  return (
    <Stage className={className} camera={5}>
      <FitPiece kind={kind} color={color} tilt={tilt} />
    </Stage>
  );
}

function FitPiece({ kind, color, tilt }: { kind: ShapeKind; color: ColorName; tilt: [number, number, number] }) {
  const { width, height } = useThree((s) => s.viewport);
  const [w, h] = EXTENTS[kind];
  return (
    <Piece position={[0, 0, 0]} rotation={tilt} scale={Math.min(width / w, height / h) * 0.86} delay={0.05} depth={0.4}>
      <Shape kind={kind} color={color} />
    </Piece>
  );
}

/* ---------- composition verticale (méthode) ---------- */

const STACK: Placement[] = [
  { kind: "bubbles", color: "sky", x: -0.05, y: 0.6, s: 1.5, d: 0 },
  { kind: "flower", color: "yellow", x: 0.25, y: 0.42, z: 1, s: 1.2, r: [0.4, 0.2, 0.3], d: 0.15 },
  { kind: "bubbles", color: "lime", x: 0.05, y: -0.05, z: 0.5, s: 1.45, r: [0, 1, 0], d: 0.3 },
  { kind: "ring", color: "pink", x: -0.12, y: -0.5, z: 1.2, s: 1.15, r: [1.1, 0.2, 0.3], d: 0.45 },
  { kind: "cursor", color: "violet", x: 0.32, y: -0.72, z: 0.5, s: 0.9, r: [0.2, -0.3, 0.4], d: 0.6 },
];

function StackPieces() {
  const { width, height } = useThree((s) => s.viewport);
  const unit = Math.min(width / 4.6, height / 7.6);
  const group = useRef<THREE.Group>(null);
  const gl = useThree((s) => s.gl);
  useFrame(() => {
    const rect = gl.domElement.getBoundingClientRect();
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    if (group.current) group.current.rotation.y = (progress - 0.5) * 1.2;
  });
  return (
    <group ref={group}>
      {STACK.map((p, i) => (
        <Piece
          key={i}
          position={[(p.x * width) / 2, (p.y * height) / 2, p.z ?? 0]}
          rotation={p.r}
          scale={p.s * unit}
          delay={p.d ?? 0}
        >
          <Shape kind={p.kind} color={p.color} transmission={0.15} />
        </Piece>
      ))}
    </group>
  );
}

export function StackScene({ className }: { className?: string }) {
  return (
    <Stage className={className}>
      <StackPieces />
    </Stage>
  );
}

/* ---------- logo gonflable ---------- */

const LOGO_COLORS: ColorName[] = ["sky", "pink", "lime", "yellow", "violet", "sky", "pink", "lime"];

function LogoPieces({ word }: { word: string }) {
  const { width } = useThree((s) => s.viewport);
  const letters = useMemo(() => {
    const gap = 0.1;
    const advances = word.split("").map((char) => letterAdvance(char));
    const out = word.split("").map((char, i) => {
      const before = advances.slice(0, i).reduce((sum, a) => sum + a + gap, 0);
      return { char, x: before + advances[i] / 2, i };
    });
    const total = advances.reduce((sum, a) => sum + a, 0) + gap * (advances.length - 1);
    return { out, total };
  }, [word]);
  const scale = (width * 0.8) / letters.total;

  return (
    <group scale={scale} position={[(-letters.total / 2) * scale, 0, 0]}>
      {letters.out.map(({ char, x, i }) => (
        <Piece
          key={i}
          position={[x, 0, 0]}
          rotation={[0, 0, (i % 2 ? 1 : -1) * 0.08]}
          scale={1}
          delay={0.1 + i * 0.08}
          depth={0.6}
          hover
        >
          <mesh geometry={textGeometry(char)} material={balloon(LOGO_COLORS[i % LOGO_COLORS.length], 0.1)} />
        </Piece>
      ))}
    </group>
  );
}

export function LogoScene({ word, className }: { word: string; className?: string }) {
  return (
    <Stage className={className} camera={8}>
      <LogoPieces word={word} />
    </Stage>
  );
}
