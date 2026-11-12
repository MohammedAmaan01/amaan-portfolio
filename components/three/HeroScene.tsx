"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vWave;

  float wave(vec3 p) {
    float t = uTime * 0.3;
    return sin(p.x * 2.1 + t)
      * sin(p.y * 2.4 - t * 0.7)
      * sin(p.z * 1.9 + t * 0.5);
  }

  void main() {
    vec3 p = position;
    float w = wave(p);
    p += normal * (0.17 * w + 0.03 * sin(p.y * 6.0 + uTime * 0.55));

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    vWave = w;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vWave;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPosition);

    float fresnel = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.4);

    vec3 blue = vec3(0.278, 0.482, 1.0);
    vec3 purple = vec3(0.588, 0.361, 1.0);
    vec3 ice = vec3(0.74, 0.83, 1.0);

    float band = 0.5 + 0.5 * sin(n.y * 3.4 + n.x * 2.2 + vWave * 1.6 + uTime * 0.22);
    vec3 chrome = mix(vec3(0.025, 0.032, 0.06), vec3(0.17, 0.21, 0.34), 0.5 + 0.5 * n.y);
    vec3 iridescent = mix(blue, purple, band);

    vec3 col = mix(chrome, iridescent, 0.4 + 0.38 * fresnel);

    vec3 lightDir = normalize(vec3(-0.4, 0.85, 0.6));
    vec3 halfDir = normalize(lightDir + v);
    float spec = pow(max(dot(n, halfDir), 0.0), 46.0);

    vec3 lightDir2 = normalize(vec3(0.65, -0.35, 0.5));
    vec3 halfDir2 = normalize(lightDir2 + v);
    float spec2 = pow(max(dot(n, halfDir2), 0.0), 16.0);

    col += ice * spec * 0.85;
    col += purple * spec2 * 0.22;
    col += mix(blue, purple, 0.5) * fresnel * 0.5;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function seeded(index: number) {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function ChromeObject() {
  const group = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = elapsed;
    }

    if (!group.current) return;

    const targetX = -state.pointer.y * 0.3 + 0.06;
    const targetY = state.pointer.x * 0.48 + elapsed * 0.07;

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      3.2,
      delta,
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      3.2,
      delta,
    );
  });

  return (
    <group ref={group} rotation={[0.08, 0, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.22, 24]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
        />
      </mesh>
      <mesh scale={1.04}>
        <icosahedronGeometry args={[1.22, 1]} />
        <meshBasicMaterial
          color="#6f8dff"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}

function OrbitDust() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 300;
    const array = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const radius = 1.65 + seeded(i * 3 + 1) * 1.2;
      const theta = seeded(i * 3 + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seeded(i * 3 + 3) - 1);

      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      array[i * 3 + 2] = radius * Math.cos(phi);
    }

    return array;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.022;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.08) * 0.08;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#9db4ff"
        size={0.016}
        sizeAttenuation
        transparent
        opacity={0.62}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 3.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ChromeObject />
      <OrbitDust />
    </Canvas>
  );
}
