import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useAudio } from '../../hooks/useAudio'

export const Magnetic = ({ children }) => {
    const ref = useRef(null)
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const { playHover } = useAudio()

    const handleMouse = (e) => {
        // Play sound only on initial entry? 
        // Usually Magnetic is continuous, so we might want to play sound onMouseEnter event instead of onMouseMove.
        // Let's add onMouseEnter handler.
        const { clientX, clientY } = e
        const { height, width, left, top } = ref.current.getBoundingClientRect()
        const middleX = clientX - (left + width / 2)
        const middleY = clientY - (top + height / 2)
        setPosition({ x: middleX, y: middleY })
    }

    const handleMouseEnter = () => {
        playHover()
    }

    const reset = () => {
        setPosition({ x: 0, y: 0 })
    }

    const { x, y } = position

    return (
        <motion.div
            style={{ position: 'relative' }}
            ref={ref}
            onMouseMove={handleMouse}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={reset}
            animate={{ x, y }}
            transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
        >
            {children}
        </motion.div>
    )
}
