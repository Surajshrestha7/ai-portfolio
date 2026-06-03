"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Text, Line, Grid } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  scrollProgress: number;
  mouse: { x: number; y: number };
}

function Monitor({
  position,
  rotation,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation || [0, 0, 0]}>
      <mesh>
        <boxGeometry args={[2.4, 1.5, 0.08]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[2.2, 1.3]} />
        <meshStandardMaterial
          color="#001a33"
          emissive="#0066ff"
          emissiveIntensity={0.3}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      {[0.3, 0, -0.3].map((y, i) => (
        <mesh key={i} position={[-0.5, y, 0.06]}>
          <planeGeometry args={[1.2, 0.04]} />
          <meshBasicMaterial color="#0066ff" transparent opacity={0.4 - i * 0.1} />
        </mesh>
      ))}
      <mesh position={[0, -0.9, 0]}>
        <boxGeometry args={[0.6, 0.3, 0.4]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function TerminalWindow({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[1.8, 1.2, 0.06]} />
        <meshStandardMaterial color="#0d0d0d" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.45, 0.04]}>
        <planeGeometry args={[1.8, 0.15]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>
      {["#ff5f57", "#febc2e", "#28c840"].map((color, i) => (
        <mesh key={i} position={[-0.75 + i * 0.15, 0.45, 0.05]}>
          <circleGeometry args={[0.04, 16]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
      <Text position={[-0.7, 0.1, 0.04]} fontSize={0.08} color="#0066ff" anchorX="left">
        $ npm run dev
      </Text>
      <Text position={[-0.7, -0.05, 0.04]} fontSize={0.06} color="#666666" anchorX="left">
        Ready on localhost:3000
      </Text>
    </group>
  );
}

function CodeBracket({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group position={position} scale={scale}>
        <Text fontSize={0.8} color="#0066ff" anchorX="center">
          {"</>"}
        </Text>
      </group>
    </Float>
  );
}

function WireframeCube({
  position,
  size = 1,
}: {
  position: [number, number, number];
  size?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.2;
      ref.current.rotation.y += delta * 0.3;
    }
  });
  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshBasicMaterial color="#0066ff" wireframe transparent opacity={0.4} />
    </mesh>
  );
}

function KeyboardKey({
  position,
  label,
}: {
  position: [number, number, number];
  label: string;
}) {
  return (
    <Float speed={2} floatIntensity={0.3}>
      <group position={position}>
        <mesh>
          <boxGeometry args={[0.35, 0.35, 0.08]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.7} roughness={0.3} />
        </mesh>
        <Text
          position={[0, 0, 0.05]}
          fontSize={0.1}
          color="#888888"
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
      </group>
    </Float>
  );
}

function GlowingWire({
  start,
  end,
}: {
  start: [number, number, number];
  end: [number, number, number];
}) {
  const points = useMemo(
    () => [new THREE.Vector3(...start), new THREE.Vector3(...end)],
    [start, end]
  );
  return <Line points={points} color="#8b5cf6" lineWidth={1} transparent opacity={0.5} />;
}

function RotatingSymbols() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.1;
  });

  const symbols = ["{", "}", "[", "]", "(", ")", ";", "/"];

  return (
    <group ref={ref}>
      {symbols.map((sym, i) => {
        const angle = (i / symbols.length) * Math.PI * 2;
        return (
          <Text
            key={i}
            position={[Math.cos(angle) * 6, 1 + Math.sin(i * 0.5), Math.sin(angle) * 6 - 8]}
            fontSize={0.4}
            color="#0066ff"
            anchorX="center"
            fillOpacity={0.6}
          >
            {sym}
          </Text>
        );
      })}
    </group>
  );
}

function SceneContent({ scrollProgress, mouse }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const { camera } = useThree();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = scrollProgress * Math.PI * 0.5 + mouse.x * 0.3;
      groupRef.current.position.y = -scrollProgress * 8;
    }

    if (lightRef.current) {
      lightRef.current.position.x = mouse.x * 5;
      lightRef.current.position.y = mouse.y * 5 + 2;
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 0.5, 0.02);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 0.3 + 1, 0.02);
    camera.lookAt(0, -scrollProgress * 3, 0);
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight ref={lightRef} position={[2, 3, 4]} intensity={2} color="#0066ff" />
      <pointLight position={[-3, -2, 2]} intensity={0.8} color="#8b5cf6" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.5} color="#ffffff" />

      <Grid
        position={[0, -4, 0]}
        args={[30, 30]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#0066ff"
        sectionSize={3}
        sectionThickness={1}
        sectionColor="#8b5cf6"
        fadeDistance={25}
        fadeStrength={1}
        infiniteGrid
      />

      <group ref={groupRef}>
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
          <Monitor position={[-4, 2, -3]} rotation={[0.1, 0.4, 0]} />
        </Float>
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.4}>
          <Monitor position={[5, 0, -5]} rotation={[0, -0.5, 0.05]} />
        </Float>
        <Float speed={0.8} floatIntensity={0.6}>
          <TerminalWindow position={[3, 3, -2]} />
        </Float>
        <Float speed={0.9} floatIntensity={0.5}>
          <TerminalWindow position={[-5, -1, -4]} />
        </Float>

        <CodeBracket position={[-2, 4, -1]} scale={1.2} />
        <CodeBracket position={[4, -2, -3]} scale={0.8} />
        <CodeBracket position={[0, -3, -6]} scale={1} />

        <WireframeCube position={[-3, 1, -6]} size={1.2} />
        <WireframeCube position={[2, -1, -7]} size={0.8} />
        <WireframeCube position={[6, 2, -4]} size={1.5} />

        <KeyboardKey position={[-1, 3, -2]} label="Fn" />
        <KeyboardKey position={[1, 4, -3]} label="K" />
        <KeyboardKey position={[-4, -2, -2]} label="Dev" />
        <KeyboardKey position={[3, 1, -1]} label="Cmd" />

        <GlowingWire start={[-4, 2, -3]} end={[3, 3, -2]} />
        <GlowingWire start={[5, 0, -5]} end={[2, -1, -7]} />
        <GlowingWire start={[-2, 4, -1]} end={[4, -2, -3]} />

        {[...Array(6)].map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const radius = 8 + (i % 2) * 2;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * radius,
                Math.sin(i) * 3 - 2,
                Math.sin(angle) * radius - 5,
              ]}
            >
              <octahedronGeometry args={[0.3 + (i % 3) * 0.15]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#0066ff" : "#8b5cf6"}
                emissive={i % 2 === 0 ? "#0066ff" : "#8b5cf6"}
                emissiveIntensity={0.2}
                metalness={0.9}
                roughness={0.1}
                wireframe={i % 3 === 0}
              />
            </mesh>
          );
        })}

        <RotatingSymbols />
      </group>
    </>
  );
}

export default function CodingUniverse({ scrollProgress, mouse }: SceneProps) {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 1, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <SceneContent scrollProgress={scrollProgress} mouse={mouse} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505]/30 via-transparent to-[#050505]/80" />
    </div>
  );
}
