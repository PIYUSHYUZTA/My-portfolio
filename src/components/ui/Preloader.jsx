import React, { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'

export const Preloader = ({ onComplete }) => {
    const [counter, setCounter] = useState(0)
    const containerRef = useRef(null)
    const textRef = useRef(null)

    useEffect(() => {
        // Counter Animation
        const interval = setInterval(() => {
            setCounter(prev => {
                if (prev >= 100) {
                    clearInterval(interval)
                    return 100
                }
                // Non-linear increment for realism
                const increment = Math.floor(Math.random() * 10) + 1
                return Math.min(prev + increment, 100)
            })
        }, 150)

        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        if (counter === 100) {
            // Exit Animation
            const tl = gsap.timeline({
                onComplete: onComplete
            })

            tl.to(textRef.current, {
                opacity: 0,
                y: -50,
                duration: 0.5,
                ease: "power2.in"
            })
                .to(containerRef.current, {
                    yPercent: -100,
                    duration: 1.2,
                    ease: "power4.inOut"
                })
        }
    }, [counter, onComplete])

    return (
        <div
            ref={containerRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100vh',
                backgroundColor: '#030305',
                zIndex: 99999, // Above everything
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: '#fff'
            }}
        >
            <div ref={textRef} style={{ textAlign: 'center' }}>
                <h1 style={{
                    fontSize: 'clamp(4rem, 10vw, 8rem)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    lineHeight: 1
                }}>
                    {counter}%
                </h1>
                <p style={{
                    marginTop: '1rem',
                    fontFamily: 'monospace',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.2em'
                }}>
                    INITIALIZING SYSTEM
                </p>
            </div>
        </div>
    )
}
