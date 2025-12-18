import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export const SkillCard3D = ({ skill }) => {
    const ref = useRef(null)

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 })
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 })

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["25deg", "-25deg"])
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-25deg", "25deg"])

    const handleMouseMove = (e) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const width = rect.width
        const height = rect.height
        const mouseXFromCenter = e.clientX - rect.left - width / 2
        const mouseYFromCenter = e.clientY - rect.top - height / 2
        x.set(mouseXFromCenter / width)
        y.set(mouseYFromCenter / height)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    // Star Rating
    const stars = [...Array(5)].map((_, i) => (
        <span key={i} className={i < skill.rating ? "text-teal" : "text-navy-600/50"}>★</span>
    ));

    return (
        <motion.div
            style={{
                perspective: 1000,
            }}
            className="w-full h-full"
        >
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="group relative h-full bg-navy-800 border border-navy-700 hover:border-teal rounded-xl p-6 flex flex-col items-center justify-between transition-all duration-300 shadow-lg"
            >
                {/* Floating Icon */}
                <div
                    style={{ transform: "translateZ(50px)" }}
                    className="text-5xl mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-transform duration-300"
                >
                    <span style={{ color: skill.color }}>{skill.icon}</span>
                </div>

                {/* Floating Text */}
                <div
                    style={{ transform: "translateZ(30px)" }}
                    className="flex flex-col items-center"
                >
                    <h4 className="font-bold text-slate-light text-lg mb-2 group-hover:text-teal transition-colors">
                        {skill.name}
                    </h4>
                    <div className="flex gap-1 text-sm">{stars}</div>
                </div>

                {/* Glare/Highlight Gradient */}
                <div
                    style={{
                        background: "radial-gradient(circle at center, rgba(100,255,218,0.15) 0%, transparent 70%)",
                        opacity: 0,
                        transform: "translateZ(10px)"
                    }}
                    className="absolute inset-0 rounded-xl group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />
            </motion.div>
        </motion.div>
    )
}
