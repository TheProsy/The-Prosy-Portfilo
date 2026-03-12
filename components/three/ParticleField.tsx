"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ count = 2000 }: { count?: number }) {
    const mesh = useRef<THREE.Points>(null!);
    const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

    const [positions, velocities] = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const vel = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10;

            vel[i * 3] = (Math.random() - 0.5) * 0.002;
            vel[i * 3 + 1] = (Math.random() - 0.5) * 0.002;
            vel[i * 3 + 2] = 0;
        }
        return [pos, vel];
    }, [count]);

    useFrame((state) => {
        if (!mesh.current) return;
        const time = state.clock.elapsedTime;
        mesh.current.rotation.y = time * 0.04;
        mesh.current.rotation.x = time * 0.02;

        // Gentle drift
        const posAttr = mesh.current.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < count; i++) {
            (posAttr.array as Float32Array)[i * 3] += velocities[i * 3];
            (posAttr.array as Float32Array)[i * 3 + 1] += velocities[i * 3 + 1];

            // Wrap around
            if (Math.abs((posAttr.array as Float32Array)[i * 3]) > 10) velocities[i * 3] *= -1;
            if (Math.abs((posAttr.array as Float32Array)[i * 3 + 1]) > 10) velocities[i * 3 + 1] *= -1;
        }
        posAttr.needsUpdate = true;
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.04}
                color="#6370f5"
                transparent
                opacity={0.6}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}

function Grid() {
    const lineRef = useRef<THREE.GridHelper>(null!);

    useFrame((state) => {
        if (!lineRef.current) return;
        lineRef.current.position.y = -5 + Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
        lineRef.current.rotation.x = -Math.PI / 2.5;
    });

    return (
        <gridHelper
            ref={lineRef}
            args={[40, 40, "#1a2234", "#1a2234"]}
            position={[0, -5, -5]}
            rotation={[-Math.PI / 2.5, 0, 0]}
        />
    );
}

export default function ParticleField() {
    return (
        <div className="absolute inset-0 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 8], fov: 60 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
            >
                <ambientLight intensity={0.5} />
                <Particles count={1500} />
                <Grid />
            </Canvas>
            {/* Gradient overlay to blend with page */}
            <div className="absolute inset-0 bg-gradient-to-b from-surface-900/20 via-transparent to-surface-900/80 pointer-events-none" />
        </div>
    );
}
