import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

export const Earth = () => {
    const pointsRef = useRef()
    const sphereRef = useRef()

    // Generate random points for "Digital Atmosphere"
    const particleCount = 2000
    const particles = useMemo(() => {
        const temp = new Float32Array(particleCount * 3)
        for (let i = 0; i < particleCount; i++) {
            const theta = THREE.MathUtils.randFloatSpread(360)
            const phi = THREE.MathUtils.randFloatSpread(360)

            // Scatter points in a spherical shell
            const x = 3 * Math.sin(theta) * Math.cos(phi)
            const y = 3 * Math.sin(theta) * Math.sin(phi)
            const z = 3 * Math.cos(theta)

            temp[i * 3] = x
            temp[i * 3 + 1] = y
            temp[i * 3 + 2] = z
        }
        return temp
    }, [])

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (pointsRef.current) {
            pointsRef.current.rotation.y = t * 0.05
        }
        if (sphereRef.current) {
            sphereRef.current.rotation.y = t * 0.1
        }
    })

    return (
        <group scale={2.5}>
            {/* Core Wireframe Sphere */}
            <Sphere ref={sphereRef} args={[1, 32, 32]} >
                <meshStandardMaterial
                    color="#0f172a"
                    emissive="#06b6d4"
                    emissiveIntensity={0.2}
                    wireframe
                    transparent
                    opacity={0.3}
                />
            </Sphere>

            {/* Inner Solid Core for occlusion */}
            <Sphere args={[0.98, 32, 32]}>
                <meshBasicMaterial color="#020617" />
            </Sphere>

            {/* Particle Cloud / "Satellites" */}
            <points ref={pointsRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={particles.length / 3}
                        array={particles}
                        itemSize={3}
                    />
                </bufferGeometry>
                <PointMaterial
                    transparent
                    color="#64ffda"
                    size={0.03}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </points>

            {/* Orbital Rings */}
            <mesh rotation-x={Math.PI / 2}>
                <torusGeometry args={[1.8, 0.01, 16, 100]} />
                <meshBasicMaterial color="#64ffda" transparent opacity={0.2} />
            </mesh>
            <mesh rotation-x={Math.PI / 2} rotation-y={Math.PI / 4}>
                <torusGeometry args={[2.2, 0.01, 16, 100]} />
                <meshBasicMaterial color="#3b82f6" transparent opacity={0.2} />
            </mesh>
        </group>
    )
}
