import React, { useEffect, useState, useRef } from 'react'
import { motion, useSpring } from 'framer-motion'
import gsap from 'gsap'

export const CustomCursor = () => {
    const cursorRef = useRef(null)
    const [hovering, setHovering] = useState(false)

    // Smooth mouse position with spring physics
    const mouseX = useSpring(0, { stiffness: 500, damping: 28 })
    const mouseY = useSpring(0, { stiffness: 500, damping: 28 })

    useEffect(() => {
        const move = (e) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
        }

        const handleMouseOver = (e) => {
            // Check if target is clickable/interactive
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
                setHovering(true)
            } else {
                setHovering(false)
            }
        }

        window.addEventListener('mousemove', move)
        document.addEventListener('mouseover', handleMouseOver) // Use capture or bubble

        return () => {
            window.removeEventListener('mousemove', move)
            document.removeEventListener('mouseover', handleMouseOver)
        }
    }, [])

    return (
        <motion.div
            ref={cursorRef}
            className="[@media(pointer:coarse)]:hidden"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: hovering ? '#60a5fa' : '#fff', // Blue on hover
                pointerEvents: 'none',
                zIndex: 9999,
                mixBlendMode: 'difference',
                translateX: '-50%',
                translateY: '-50%',
                x: mouseX,
                y: mouseY
            }}
            animate={{
                scale: hovering ? 4 : 1, // Huge expansion on hover
                opacity: 1
            }}
        />
    )
}
