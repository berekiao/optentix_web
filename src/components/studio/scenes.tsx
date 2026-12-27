"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";

const BRAND = ["#c6dbff", "#ffb8fc", "#d4f86a", "#ffffff"] as const;
const DOTS: [number, number][] = [
  [-1, 1],
  [1, 1],
  [-1, -1],
  [1, -1],
];

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Stage({ children, className = "", camera = 8, fov = 32 }: { children: ReactNode; className?: string; camera?: number; fov?: number }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapper.current!;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setMounted(true), { rootMargin: "500px" });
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
          flat
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, camera], fov }}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          {children}
        </Canvas>
      )}
    </div>
  );
}

function StudioLight() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={5} position={[-4, 5, 3]} rotation-x={Math.PI / 2} scale={[7, 1.2, 1]} />
      <Lightformer form="rect" intensity={3} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[8, 0.7, 1]} />
      <Lightformer form="rect" intensity={1.6} color="#c6dbff" position={[-5, -1, 1]} rotation-y={Math.PI / 2} scale={[6, 1, 1]} />
      <Lightformer form="rect" intensity={1.2} color="#ffb8fc" position={[2, -5, 2]} rotation-x={-Math.PI / 2} scale={[5, 1, 1]} />
    </Environment>
  );
}

function canvasTexture(size: number, draw: (ctx: CanvasRenderingContext2D, s: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d")!, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const glowTexture = () =>
  canvasTexture(256, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.3, "rgba(255,255,255,.35)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });

/* ---------- Les couches d'un produit : plan, code, interface, icône ---------- */

function drawPlan(ctx: CanvasRenderingContext2D, s: number) {
  ctx.strokeStyle = "rgba(198,219,255,.28)";
  ctx.lineWidth = 2;
  for (let i = 1; i < 12; i++) {
    const p = (i * s) / 12;
    ctx.beginPath();
    ctx.moveTo(p, s * 0.06);
    ctx.lineTo(p, s * 0.94);
    ctx.moveTo(s * 0.06, p);
    ctx.lineTo(s * 0.94, p);
    ctx.stroke();
  }
  ctx.strokeStyle = "#c6dbff";
  ctx.lineWidth = 7;
  ctx.strokeRect(s * 0.17, s * 0.17, s * 0.66, s * 0.25);
  ctx.strokeRect(s * 0.17, s * 0.5, s * 0.3, s * 0.33);
  ctx.strokeRect(s * 0.53, s * 0.5, s * 0.3, s * 0.33);
  ctx.beginPath();
  ctx.moveTo(s * 0.17, s * 0.17);
  ctx.lineTo(s * 0.83, s * 0.42);
  ctx.moveTo(s * 0.83, s * 0.17);
  ctx.lineTo(s * 0.17, s * 0.42);
  ctx.stroke();
}

function drawCode(ctx: CanvasRenderingContext2D, s: number) {
  const rows: [number, [number, number][]][] = [
    [0, [[0.16, 1], [0.24, 3]]],
    [1, [[0.1, 3], [0.2, 0], [0.12, 2]]],
    [2, [[0.3, 3], [0.14, 1]]],
    [2, [[0.12, 2], [0.26, 3]]],
    [3, [[0.22, 0], [0.1, 3], [0.1, 1]]],
    [2, [[0.18, 3]]],
    [1, [[0.14, 1], [0.24, 0]]],
    [0, [[0.1, 3]]],
  ];
  rows.forEach(([indent, parts], row) => {
    let x = s * (0.14 + indent * 0.065);
    const y = s * (0.16 + row * 0.092);
    parts.forEach(([w, color]) => {
      ctx.fillStyle = BRAND[color];
      ctx.beginPath();
      ctx.roundRect(x, y, w * s, s * 0.036, s * 0.018);
      ctx.fill();
      x += (w + 0.03) * s;
    });
  });
}

function drawInterface(ctx: CanvasRenderingContext2D, s: number) {
  const block = (x: number, y: number, w: number, h: number, fill: string, r = 0.035) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x * s, y * s, w * s, h * s, r * s);
    ctx.fill();
  };
  block(0.12, 0.12, 0.2, 0.045, "#fff");
  block(0.74, 0.11, 0.14, 0.065, "#d4f86a", 0.03);
  block(0.12, 0.24, 0.76, 0.28, "#c6dbff");
  block(0.18, 0.31, 0.34, 0.05, "#101014", 0.02);
  block(0.18, 0.39, 0.22, 0.04, "#101014", 0.02);
  block(0.12, 0.57, 0.36, 0.3, "#ffb8fc");
  block(0.52, 0.57, 0.36, 0.13, "#2b2b31");
  block(0.52, 0.74, 0.36, 0.13, "#2b2b31");
}

const LAYERS = [drawPlan, drawCode, drawInterface];

function Layers() {
  const root = useRef<THREE.Group>(null);
  const slabs = useRef<(THREE.Group | null)[]>([]);
  const textures = useMemo(() => LAYERS.map((draw) => canvasTexture(1024, draw)), []);
  const glow = useMemo(() => glowTexture(), []);
  const calm = useMemo(() => still(), []);
  const { width, height } = useThree((s) => s.viewport);
  const scale = Math.min(width / 4.5, height / 6.2);

  useFrame(({ clock, pointer }, dt) => {
    const t = clock.elapsedTime;
    const open = calm ? 1 : Math.min(1, t / 1.8);
    const eased = 1 - Math.pow(1 - open, 4);
    slabs.current.forEach((slab, i) => {
      if (!slab) return;
      const breathe = calm ? 0 : Math.sin(t * 0.8 - i * 0.7) * 0.07;
      slab.position.z = (i - 1.5) * (0.16 + eased * 1.02) + breathe;
    });
    if (root.current && !calm) {
      const k = Math.min(1, dt * 3);
      root.current.rotation.x += (-pointer.y * 0.14 - root.current.rotation.x) * k;
      root.current.rotation.y += (pointer.x * 0.24 - root.current.rotation.y) * k;
    }
  });

  return (
    <group ref={root} scale={scale}>
      <group rotation={[-0.98, 0, 0]}>
        <group rotation={[0, 0, Math.PI / 4]}>
          {textures.map((texture, i) => (
            <group key={i} ref={(el) => void (slabs.current[i] = el)}>
              <RoundedBox args={[2.5, 2.5, 0.12]} radius={0.06} smoothness={4}>
                <meshPhysicalMaterial color="#17171d" metalness={0.3} roughness={0.42} clearcoat={0.7} clearcoatRoughness={0.3} envMapIntensity={0.9} />
              </RoundedBox>
              <mesh position={[0, 0, 0.066]}>
                <planeGeometry args={[2.36, 2.36]} />
                <meshBasicMaterial map={texture} transparent toneMapped={false} />
              </mesh>
            </group>
          ))}

          <group ref={(el) => void (slabs.current[3] = el)}>
            <RoundedBox args={[2.5, 2.5, 0.34]} radius={0.16} smoothness={8}>
              <meshPhysicalMaterial color="#9dbcff" transparent opacity={0.34} roughness={0.08} clearcoat={1} envMapIntensity={1.1} depthWrite={false} />
            </RoundedBox>
            {DOTS.map(([x, y], i) => (
              <group key={i} position={[x * 0.53, y * 0.53, 0.3]}>
                <mesh>
                  <sphereGeometry args={[0.41, 48, 48]} />
                  <meshPhysicalMaterial color={BRAND[i]} emissive={BRAND[i]} emissiveIntensity={0.42} roughness={0.2} clearcoat={1} envMapIntensity={0.55} />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      </group>
      <mesh position={[0, 1.6, -3]}>
        <planeGeometry args={[7, 7]} />
        <meshBasicMaterial map={glow} color="#7fa4ff" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

export function LayersScene({ className }: { className?: string }) {
  return (
    <Stage className={className} camera={11} fov={30}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[-4, 6, 5]} intensity={2.2} />
      <StudioLight />
      <Layers />
    </Stage>
  );
}

/* ---------- Diaphragme : s'ouvre avec le défilement, le logo devient net ---------- */

const BLADES = 9;
const INNER = 0.66;
const OUTER = 1.36;
const SPAN = 2.65;

/** Bande en arc, lisse, qui s'élève le long de sa course pour passer sur la lame voisine. */
function bladeGeometry(inner: number, outer: number, lift: number) {
  const arcs = 96;
  const rings = 10;
  const position: number[] = [];
  const color: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= arcs; i++) {
    const u = i / arcs;
    const angle = u * SPAN;
    for (let j = 0; j <= rings; j++) {
      const v = j / rings;
      const r = inner + (outer - inner) * v;
      position.push(Math.cos(angle) * r, Math.sin(angle) * r, u * 0.3 + lift);
      const shade = 0.4 + 0.6 * Math.pow(1 - v, 1.4);
      color.push(shade, shade, shade);
      if (i < arcs && j < rings) {
        const k = i * (rings + 1) + j;
        index.push(k, k + 1, k + rings + 1, k + 1, k + rings + 2, k + rings + 1);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(color, 3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return geo;
}

function drawBezel(ctx: CanvasRenderingContext2D, s: number) {
  const c = s / 2;
  const at = (angle: number, draw: () => void) => {
    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(angle);
    draw();
    ctx.restore();
  };
  for (let i = 0; i < 120; i++) {
    at((i / 120) * Math.PI * 2, () => {
      ctx.fillStyle = i % 10 ? "rgba(255,255,255,.28)" : "#fff";
      ctx.fillRect(-1.5, -s * 0.36, 3, i % 10 ? s * 0.012 : s * 0.024);
    });
  }
  ctx.font = `600 ${s * 0.034}px ui-sans-serif, system-ui, sans-serif`;
  ctx.textAlign = "center";
  ["1.4", "2", "2.8", "4", "5.6", "8", "11", "16", "1.4", "2", "2.8", "4"].forEach((stop, i) => {
    at((i / 12) * Math.PI * 2, () => {
      ctx.fillStyle = i === 0 ? "#d4f86a" : "rgba(255,255,255,.8)";
      ctx.fillText(stop, 0, -s * 0.4);
    });
  });
}

const lightShader = {
  uniforms: { uOpen: { value: 0 }, uTime: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `
    varying vec2 vUv; uniform float uOpen; uniform float uTime;
    float dot4(vec2 p, vec2 c, float soft){ return 1.-smoothstep(.27-soft*.5, .27+soft, length(p-c)); }
    void main(){
      float soft = mix(.62, .008, smoothstep(.12, .92, uOpen));
      vec2 p = vUv*1.12;
      p += (1.-uOpen)*.05*vec2(sin(uTime*.7+p.y*3.), cos(uTime*.6+p.x*3.));
      float o = .3;
      vec3 col = vec3(0.);
      col += vec3(.776,.859,1.) * dot4(p, vec2(-o, o), soft);
      col += vec3(1.,.722,.988) * dot4(p, vec2( o, o), soft);
      col += vec3(.831,.973,.416) * dot4(p, vec2(-o,-o), soft);
      col += vec3(1.) * dot4(p, vec2( o,-o), soft);
      col += vec3(.05,.06,.10) * (1.-smoothstep(.0,1.1,length(p)));
      gl_FragColor = vec4(col, 1.);
    }`,
};

function Iris({ progress }: { progress: RefObject<number> }) {
  const blades = useRef<(THREE.Group | null)[]>([]);
  const ring = useRef<THREE.Mesh>(null);
  const root = useRef<THREE.Group>(null);
  const light = useRef<THREE.ShaderMaterial>(null);
  const halo = useRef<THREE.MeshBasicMaterial>(null);
  const eased = useRef(0);
  const geometry = useMemo(() => bladeGeometry(INNER, OUTER, 0), []);
  const rim = useMemo(() => bladeGeometry(INNER, INNER + 0.012, 0.004), []);
  const bezel = useMemo(() => canvasTexture(2048, drawBezel), []);
  const glow = useMemo(() => glowTexture(), []);
  const uniforms = useMemo(() => THREE.UniformsUtils.clone(lightShader.uniforms), []);
  const { width, height } = useThree((s) => s.viewport);
  const scale = Math.min(width, height) / 3.6;

  const barrel = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 1.54, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, 0.98, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return new THREE.ExtrudeGeometry(shape, { depth: 0.1, curveSegments: 160, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 6 });
  }, []);

  useFrame(({ clock, pointer }, dt) => {
    eased.current += (progress.current - eased.current) * Math.min(1, dt * 7);
    const p = eased.current;
    const angle = THREE.MathUtils.lerp(0.74, 0.02, p);
    blades.current.forEach((blade) => blade && (blade.rotation.z = angle));
    if (ring.current) ring.current.rotation.z = -(1 - p) * ((Math.PI * 2 * 7) / 12);
    if (light.current) {
      light.current.uniforms.uOpen.value = p;
      light.current.uniforms.uTime.value = clock.elapsedTime;
    }
    if (halo.current) halo.current.opacity = p * 0.07;
    if (root.current) {
      root.current.rotation.x = -pointer.y * 0.1;
      root.current.rotation.y = pointer.x * 0.14;
    }
  });

  return (
    <group ref={root} scale={scale}>
      <mesh position={[0, 0, -0.12]}>
        <circleGeometry args={[1, 96]} />
        <shaderMaterial ref={light} uniforms={uniforms} vertexShader={lightShader.vertexShader} fragmentShader={lightShader.fragmentShader} />
      </mesh>
      {Array.from({ length: BLADES }, (_, i) => (
        <group key={i} rotation={[0, 0, (i / BLADES) * Math.PI * 2]}>
          <group position={[1, 0, 0]} ref={(el) => void (blades.current[i] = el)}>
            <mesh geometry={geometry} position={[-1, 0, 0]}>
              <meshStandardMaterial color="#5d5e6b" vertexColors metalness={0.55} roughness={0.42} envMapIntensity={0.9} side={THREE.DoubleSide} />
            </mesh>
            <mesh geometry={rim} position={[-1, 0, 0]}>
              <meshBasicMaterial color="#b9bccb" side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>
      ))}
      <mesh geometry={barrel} position={[0, 0, 0.34]}>
        <meshPhysicalMaterial color="#0d0d10" metalness={0.7} roughness={0.34} clearcoat={0.6} envMapIntensity={1.1} />
      </mesh>
      <mesh ref={ring} position={[0, 0, 0.48]}>
        <circleGeometry args={[1.54, 128]} />
        <meshBasicMaterial map={bezel} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.6]}>
        <planeGeometry args={[3.2, 3.2]} />
        <meshBasicMaterial ref={halo} map={glow} color="#cfdcff" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

export function IrisScene({ progress, className }: { progress: RefObject<number>; className?: string }) {
  return (
    <Stage className={className} camera={9} fov={28}>
      <directionalLight position={[-3, 4, 5]} intensity={2} />
      <StudioLight />
      <Iris progress={progress} />
    </Stage>
  );
}
