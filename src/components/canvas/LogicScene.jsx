import React, { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Stars, Float, MeshTransmissionMaterial } from '@react-three/drei'
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import gsap from 'gsap'

function ParticleNetwork({ count = 800 }) {
    const points = useRef()
    const particlesPosition = useMemo(() => {
        const positions = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            const r = Math.random() * 15
            const theta = Math.random() * 2 * Math.PI
            const phi = Math.acos(2 * Math.random() - 1)
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            positions[i * 3 + 2] = r * Math.cos(phi)
        }
        return positions
    }, [count])

    useFrame((state) => {
        // Basic rotation
        points.current.rotation.y = state.clock.getElapsedTime() * 0.05

        // Smooth Mouse Parallax
        const { mouse } = state
        points.current.rotation.x += (mouse.y * 0.2 - points.current.rotation.x) * 0.05
        points.current.rotation.y += (mouse.x * 0.2 - points.current.rotation.y) * 0.05
    })

    // GSAP Scroll Interaction
    React.useEffect(() => {
        if (!points.current) return

        const handleScroll = () => {
            const scrollY = window.scrollY
            gsap.to(points.current.rotation, {
                z: scrollY * 0.0005,
                duration: 1,
                ease: "power2.out"
            })
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={particlesPosition.length / 3} array={particlesPosition} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.06} color="#60a5fa" sizeAttenuation transparent opacity={0.6} blending={THREE.AdditiveBlending} />
        </points>
    )
}

function GlassCore() {
    const mesh = useRef()
    const { viewport } = useThree()

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        const scrollY = window.scrollY

        // Base Rotation
        mesh.current.rotation.x = t * 0.2
        mesh.current.rotation.y = t * 0.25

        // SCROLLYTELLING LOGIC
        // 1. Initial Position (Hero): Center
        // 2. Scroll > 500 (About): Shift Left
        // 3. Scroll > 1500 (Skills): Explode/Scale up

        const targetX = scrollY > 500 && scrollY < 1500 ? -2 : 0
        const targetScale = scrollY > 1500 ? 1.5 : 1.5 // Keep big or change

        // Lerp to target position for smoothness
        mesh.current.position.x += (targetX - mesh.current.position.x) * 0.05
        mesh.current.scale.setScalar(targetScale + Math.sin(t) * 0.05)
    })

    return (
        <group>
            <mesh ref={mesh} scale={1.2}>
                <torusKnotGeometry args={[0.8, 0.3, 128, 16]} />
                <MeshTransmissionMaterial
                    backside samples={16} resolution={512} transmission={0.95} roughness={0.0}
                    clearcoat={1} ior={1.5} thickness={0.5} chromaticAberration={1} anisotropy={1}
                    distortion={0.8} distortionScale={0.5} temporalDistortion={0.1} color="#ffffff" bg="#030305"
                />
            </mesh>
            <mesh scale={1.5}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.05} />
            </mesh>
        </group>
    )
}

export const LogicScene = () => {
    return (
        <group>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
            <pointLight position={[-10, -10, -5]} intensity={1} color="#8b5cf6" />

            <Stars radius={60} depth={60} count={5000} factor={4} saturation={0} fade speed={1} />

            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <GlassCore />
            </Float>

            <ParticleNetwork />

            <EffectComposer disableNormalPass>
                <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} radius={0.6} />
                <Noise opacity={0.05} />
                <Vignette eskil={false} offset={0.1} darkness={1.1} />
            </EffectComposer>
        </group>
    )
}
