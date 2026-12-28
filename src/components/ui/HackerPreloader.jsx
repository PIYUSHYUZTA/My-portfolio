import React, { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'

const bootSequence = [
    "INITIALIZING_CORE_SYSTEM...",
    "LOADING_MODULE: [REACT_FIBER]... OK",
    "LOADING_MODULE: [THREE_JS_ENGINE]... OK",
    "ESTABLISHING_SECURE_CONNECTION...",
    "DECRYPTING_USER_DATA...",
    "BYPASSING_FIREWALL [PROXY_77]...",
    "OPTIMIZING_NEURAL_NETWORKS...",
    "RENDERING_VIRTUAL_ENVIRONMENT...",
    "ALLOCATING_MEMORY_BLOCKS...",
    "SYSTEM_READY."
]

export const HackerPreloader = ({ onComplete }) => {
    const [lines, setLines] = useState([])
    const containerRef = useRef(null)
    const textRef = useRef(null)

    useEffect(() => {
        // Line-by-line typing simulation
        let currentIndex = 0

        const interval = setInterval(() => {
            setLines(prev => {
                if (currentIndex >= bootSequence.length) {
                    clearInterval(interval)
                    // Trigger exit sequence
                    setTimeout(runExitSequence, 800)
                    return prev
                }
                const newLine = bootSequence[currentIndex]
                currentIndex++
                return [...prev, newLine]
            })
        }, 150) // Speed of typing

        const runExitSequence = () => {
            // Cinemtaic Reveal
            const tl = gsap.timeline({
                onComplete: onComplete
            })

            tl.to(textRef.current, {
                opacity: 0,
                filter: "blur(10px)",
                scale: 1.5,
                duration: 0.5,
                ease: "power2.in"
            })
                .to(containerRef.current, {
                    height: 0,
                    duration: 0.8,
                    ease: "expo.inOut"
                })
        }

        return () => clearInterval(interval)
    }, [onComplete])

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[99999] bg-black flex flex-col justify-end p-6 sm:p-10 md:p-20 font-mono text-teal overflow-hidden"
        >
            <div ref={textRef} className="w-full max-w-4xl">
                {lines.map((line, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-1 text-[11px] sm:text-sm md:text-lg opacity-80"
                    >
                        <span className="text-slate-500 mr-2 sm:mr-4">{(1000 + i * 42).toString(16).toUpperCase()} ::</span>
                        <span className={i === lines.length - 1 ? "text-white font-bold" : "text-teal"}>
                            {line}
                        </span>
                    </motion.div>
                ))}
                <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-3 h-5 bg-teal inline-block ml-2 align-middle"
                />
            </div>

            {/* Background Noise/Grid */}
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#64ffda_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>
    )
}
