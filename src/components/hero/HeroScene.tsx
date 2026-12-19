"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------
   Floating embers: one Points draw call with a tiny custom shader.
   ------------------------------------------------------------------ */
const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aSpeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    // drift upward and wrap around, with a gentle sideways sway
    p.y = mod(p.y + uTime * aSpeed + 6.0, 12.0) - 6.0;
    p.x += sin(uTime * 0.25 + position.z * 2.0) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * 34.0 * uPixelRatio / -mv.z;
    // fade near the top and bottom of the volume
    vAlpha = smoothstep(6.0, 3.5, abs(p.y)) * (0.35 + aScale * 0.5);
  }
`;

const particleFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float glow = smoothstep(0.5, 0.0, d);
    vec3 color = mix(vec3(1.0, 0.42, 0.0), vec3(1.0, 0.78, 0.5), glow * glow);
    gl_FragColor = vec4(color, glow * vAlpha);
  }
`;

function Embers({ count }: { count: number }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const { gl } = useThree();

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.3) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      scales[i] = Math.pow(Math.random(), 2.2) * 1.6 + 0.15;
      speeds[i] = 0.05 + Math.random() * 0.22;
    }
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    g.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    return g;
  }, [count]);

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) } }),
    [gl]
  );

  useFrame((_, delta) => {
    if (material.current) material.current.uniforms.uTime.value += delta;
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={material}
        vertexShader={particleVertex}
        fragmentShader={particleFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ------------------------------------------------------------------
   Light trails: thin tubes with a bright pulse travelling along them.
   ------------------------------------------------------------------ */
const trailVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const trailFragment = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform float uSpeed;
  varying vec2 vUv;
  void main() {
    float head = fract(uTime * uSpeed + uOffset);
    float dist = vUv.x - head;
    // long soft tail behind a bright head
    float tail = smoothstep(-0.32, 0.0, dist) * step(dist, 0.0);
    float pulse = pow(tail, 3.0);
    float base = 0.06;
    float edge = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
    vec3 color = mix(vec3(1.0, 0.42, 0.0), vec3(1.0, 0.85, 0.6), pulse);
    gl_FragColor = vec4(color, (base + pulse) * edge);
  }
`;

type TrailSpec = { points: [number, number, number][]; offset: number; speed: number; radius: number };

const TRAILS: TrailSpec[] = [
  { points: [[-9, -3.5, -2], [-3, -1.2, -1], [2, 0.8, 0], [7, 3.6, -1.5]], offset: 0.0, speed: 0.09, radius: 0.014 },
  { points: [[-8, 2.8, -3], [-2, 1.6, -2], [3, -0.4, -1.2], [9, -2.6, -2]], offset: 0.45, speed: 0.07, radius: 0.01 },
  { points: [[-10, -0.4, -4], [-4, 0.6, -3], [1.5, 2.4, -2.5], [8, 4.4, -4]], offset: 0.7, speed: 0.06, radius: 0.012 },
  { points: [[-7, -4.6, -1], [0, -2.8, 0.5], [5, -0.2, 0], [10, 1.2, -1]], offset: 0.25, speed: 0.08, radius: 0.009 },
];

function Trail({ spec }: { spec: TrailSpec }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(spec.points.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(curve, 160, spec.radius, 6, false);
  }, [spec]);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uOffset: { value: spec.offset }, uSpeed: { value: spec.speed } }),
    [spec]
  );
  useFrame((_, delta) => {
    if (material.current) material.current.uniforms.uTime.value += delta;
  });
  return (
    <mesh geometry={geometry}>
      <shaderMaterial
        ref={material}
        vertexShader={trailVertex}
        fragmentShader={trailFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/** Tilts the whole scene toward the pointer for depth. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.12, 0.04);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.08, 0.04);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, x * 0.3, 0.04);
  });
  return <group ref={group}>{children}</group>;
}

export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [count] = useState(() => (window.innerWidth < 768 ? 260 : 620));

  // Stop rendering when the hero is off screen.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapper} className="absolute inset-0">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <Rig>
          <Embers count={count} />
          {TRAILS.map((spec, i) => (
            <Trail key={i} spec={spec} />
          ))}
        </Rig>
      </Canvas>
    </div>
  );
}
