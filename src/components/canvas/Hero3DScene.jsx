import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, PresentationControls, Environment, ContactShadows, Html, useGLTF, Float, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

function LaptopModel(props) {
    const group = useRef()
    // Note: In a real "Blender" workflow, you would verify if a .glb exists.
    // Since we are procedural, we build the mesh groups manually.

    return (
        <group ref={group} {...props} dispose={null}>
            {/* Laptop Base */}
            <mesh position={[0, -0.5, 0]}>
                <boxGeometry args={[3, 0.2, 2]} />
                <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Keyboard Area (Textured feel) */}
            <mesh position={[0, -0.39, 0.3]}>
                <boxGeometry args={[2.6, 0.05, 1]} />
                <meshStandardMaterial color="#0f172a" roughness={1} />
            </mesh>

            {/* Screen Hinge */}
            <mesh position={[0, -0.5, -0.95]}>
                <cylinderGeometry args={[0.05, 0.05, 3.05, 32]} rotation={[0, 0, Math.PI / 2]} />
                <meshStandardMaterial color="#334155" />
            </mesh>

            {/* Lid Group - Rotated open */}
            <group position={[0, -0.4, -0.95]} rotation={[-Math.PI / 4, 0, 0]}>
                {/* Lid Back */}
                <mesh position={[0, 1, 0]}>
                    <boxGeometry args={[3, 2, 0.1]} />
                    <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
                </mesh>
                {/* Screen Bezel */}
                <mesh position={[0, 1, 0.06]}>
                    <boxGeometry args={[2.9, 1.9, 0.05]} />
                    <meshStandardMaterial color="#000000" />
                </mesh>
                {/* The Screen (Glowing Code) */}
                <mesh position={[0, 1, 0.09]}>
                    <planeGeometry args={[2.8, 1.8]} />
                    <meshBasicMaterial color="#000000" toneMapped={false} />
                </mesh>

                {/* HTML Overlay as Screen Content */}
                <Html
                    transform
                    wrapperClass="htmlScreen"
                    distanceFactor={1.5}
                    position={[0, 1, 0.1]}
                    rotation-x={0}
                    style={{
                        width: '580px',
                        height: '380px',
                        background: '#0f172a',
                        borderRadius: '4px',
                        padding: '20px',
                        overflow: 'hidden',
                        opacity: 0.9,
                        border: '1px solid #334155'
                    }}
                >
                    <div style={{ fontFamily: 'monospace', color: '#64ffda', fontSize: '18px' }}>
                        <div>&gt; initialize_system</div>
                        <div style={{ color: '#94a3b8' }}>Loading modules...</div>
                        <div style={{ marginTop: '10px' }}>[OK] React.Core</div>
                        <div>[OK] Three.Fiber</div>
                        <div>[OK] Neural.Net</div>
                        <div style={{ marginTop: '20px', color: '#ffffff', fontWeight: 'bold' }}>
                            HELLO_WORLD<span className="animate-pulse">_</span>
                        </div>
                        {/* Simulated code block */}
                        <div style={{ marginTop: '30px', color: '#3b82f6', fontSize: '12px', opacity: 0.7 }}>
                            const Portfolio = () ={'>'} {'{'}
                            <br />&nbsp;&nbsp;return "Extraordinary";
                            <br />{'}'}
                        </div>
                    </div>
                </Html>
            </group>
        </group>
    )
}

// Floating Tech Shapes
function FloatingDebris() {
    return (
        <group>
            <Float speed={2} rotationIntensity={1} floatIntensity={1} position={[-2, 1, -1]}>
                <mesh>
                    <tetrahedronGeometry args={[0.5]} />
                    <meshStandardMaterial color="#64ffda" wireframe transparent opacity={0.3} />
                </mesh>
            </Float>
            <Float speed={3} rotationIntensity={2} floatIntensity={0.5} position={[2.5, -1, 0]}>
                <mesh>
                    <boxGeometry args={[0.3, 0.3, 0.3]} />
                    <meshStandardMaterial color="#3b82f6" metalness={1} roughness={0} />
                </mesh>
            </Float>
            <Float speed={1.5} rotationIntensity={1} floatIntensity={2} position={[2, 2, -2]}>
                <mesh>
                    <octahedronGeometry args={[0.4]} />
                    <meshStandardMaterial color="#8b5cf6" transparent opacity={0.6} />
                </mesh>
            </Float>
        </group>
    )
}

export const Hero3DScene = () => {
    return (
        <div className='h-full w-full absolute inset-0'>
            <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 8], fov: 45 }}>
                <PerspectiveCamera makeDefault position={[0, 1, 6]} />

                {/* Studio Lighting */}
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={2048} castShadow />
                <Environment preset="city" />

                {/* Floating Presentation */}
                <PresentationControls
                    global
                    zoom={0.8}
                    rotation={[0, -Math.PI / 6, 0]}
                    polar={[-Math.PI / 4, Math.PI / 4]}
                    azimuth={[-Math.PI / 4, Math.PI / 4]}
                    config={{ mass: 2, tension: 400 }}
                    snap={{ mass: 4, tension: 400 }}
                >
                    <Float rotationIntensity={0.4} >
                        {/* Placeholder for future BLENDER GLB:
                        <Model url="/laptop.glb" />
                    */}
                        <LaptopModel rotation-x={0.1} position-y={-1.2} />
                        <FloatingDebris />
                    </Float>
                </PresentationControls>

                <ContactShadows position={[0, -2.4, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
            </Canvas>
        </div>
    )
}
