import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Cloud, Stars, Float } from '@react-three/drei'
import * as THREE from 'three'

function Tunnel() {
    const tunnelRef = useRef()

    // Create a curved path for the tunnel
    const path = useMemo(() => {
        const points = []
        for (let i = 0; i < 50; i++) {
            const t = i / 50 * Math.PI * 2
            points.push(
                new THREE.Vector3(
                    Math.cos(t) * 10,
                    Math.sin(t) * 10,
                    i * 2 // Stretch along Z
                )
            )
        }
        return new THREE.CatmullRomCurve3(points)
    }, [])

    // Texture scrolling logic
    useFrame((state) => {
        if (tunnelRef.current) {
            // Simple rotation for now, we want "forward" motion
            // In a tube, offset texture y to move forward
            tunnelRef.current.material.map.offset.x -= 0.02
        }
    })

    // Procedural Grid Texture
    const texture = useMemo(() => {
        const canvas = document.createElement('canvas')
        canvas.width = 1024
        canvas.height = 1024
        const context = canvas.getContext('2d')
        context.fillStyle = '#000000'
        context.fillRect(0, 0, 1024, 1024)

        context.strokeStyle = '#64ffda'
        context.lineWidth = 4
        context.shadowBlur = 20
        context.shadowColor = '#64ffda'

        // Draw Grid
        for (let i = 0; i < 20; i++) {
            const y = (i / 20) * 1024
            context.beginPath()
            context.moveTo(0, y)
            context.lineTo(1024, y)
            context.stroke()
        }
        for (let i = 0; i < 20; i++) {
            const x = (i / 20) * 1024
            context.beginPath()
            context.moveTo(x, 0)
            context.lineTo(x, 1024)
            context.stroke()
        }

        const tex = new THREE.CanvasTexture(canvas)
        tex.wrapS = THREE.RepeatWrapping
        tex.wrapT = THREE.RepeatWrapping
        return tex
    }, [])

    return (
        <mesh ref={tunnelRef} rotation={[0, 0, 0]} position={[0, 0, -10]}>
            <cylinderGeometry args={[10, 10, 100, 32, 1, true]} />
            <meshBasicMaterial
                map={texture}
                side={THREE.BackSide}
                transparent
                opacity={0.8}
                blending={THREE.AdditiveBlending}
            />
        </mesh>
    )
}

function SpeedLines() {
    const lines = useRef()
    useFrame(({ clock }) => {
        if (lines.current) {
            lines.current.rotation.z = clock.getElapsedTime() * 0.1
            lines.current.position.z = (clock.getElapsedTime() * 20) % 20
        }
    })

    return (
        <group ref={lines}>
            {[...Array(50)].map((_, i) => (
                <mesh key={i} position={[
                    (Math.random() - 0.5) * 30,
                    (Math.random() - 0.5) * 30,
                    -Math.random() * 50
                ]}>
                    <boxGeometry args={[0.05, 0.05, 10]} />
                    <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
                </mesh>
            ))}
        </group>
    )
}

export const WarpTunnel = () => {
    return (
        <div className="w-full h-full absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }} gl={{ antialias: false }}>
                <fog attach="fog" args={['#000000', 5, 50]} />
                <color attach="background" args={['#000000']} />

                <Tunnel />
                <SpeedLines />

                {/* Immersive Lighting */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} color="#64ffda" intensity={2} />
            </Canvas>
        </div>
    )
}
