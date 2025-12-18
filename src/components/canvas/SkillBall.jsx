import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, TrackballControls, Float } from '@react-three/drei'
import * as THREE from 'three'

const SkillText = ({ children, position, color }) => {
    return (
        <Float floatIntensity={2} rotationIntensity={1}>
            <Text
                color={color}
                fontSize={1.2}
                position={position}
                anchorX="center"
                anchorY="middle"
                font="/fonts/Inter-Bold.ttf" // Fallback to default if not found
            >
                {children}
            </Text>
        </Float>
    )
}

const WordCloud = ({ skills, radius = 8 }) => {
    const group = useRef()

    // Algo to distribute points on a sphere (Fibonacci Sphere)
    const words = useMemo(() => {
        const temp = []
        const phi = Math.PI * (3 - Math.sqrt(5))
        for (let i = 0; i < skills.length; i++) {
            const y = 1 - (i / (skills.length - 1)) * 2
            const rad = Math.sqrt(1 - y * y)
            const theta = phi * i

            const x = Math.cos(theta) * rad
            const z = Math.sin(theta) * rad

            temp.push({
                pos: new THREE.Vector3(x * radius, y * radius, z * radius),
                word: skills[i].name,
                color: skills[i].color
            })
        }
        return temp
    }, [skills, radius])

    useFrame((state) => {
        if (group.current) {
            group.current.rotation.y += 0.001
            group.current.rotation.x += 0.0005
        }
    })

    return (
        <group ref={group}>
            {words.map((item, i) => (
                <SkillText key={i} position={item.pos} color={item.color}>
                    {item.word}
                </SkillText>
            ))}
        </group>
    )
}

export const SkillBall = ({ allSkills }) => {
    return (
        <div className="w-full h-[600px] cursor-grab active:cursor-grabbing">
            <Canvas camera={{ position: [0, 0, 18], fov: 50 }} dpr={[1, 2]}>
                <fog attach="fog" args={['#000', 10, 25]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <WordCloud skills={allSkills} />
                <TrackballControls noZoom />
            </Canvas>
        </div>
    )
}
