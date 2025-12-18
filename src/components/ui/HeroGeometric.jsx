import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame } from 'framer-motion'
import { cn } from '../../utils/cn'

function Box({ className, ...props }) {
    return (
        <span
            className={cn(
                "pointer-events-none absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal/20 bg-navy-800/10 opacity-50 blur-[80px]",
                className
            )}
            {...props}
        />
    )
}

function ElegantShape({ className, delay = 0, width = 400, height = 100, rotate = 0, gradient = "from-teal/20" }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -150, rotate: rotate - 15 }}
            animate={{ opacity: 1, y: 0, rotate: rotate }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                style={{ width, height }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "backdrop-blur-[2px] border-2 border-white/[0.15]",
                        "shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]",
                        "after:absolute after:inset-0 after:rounded-full after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]"
                    )}
                />
            </motion.div>
        </motion.div>
    )
}

export const HeroGeometric = ({ badge = "React" }) => {
    const ref = useRef(null)

    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], ["17.5deg", "-17.5deg"]), {
        damping: 15,
        mass: 2,
        stiffness: 100,
    })
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], ["-17.5deg", "17.5deg"]), {
        damping: 15,
        mass: 2,
        stiffness: 100,
    })

    function handleMouseMove(e) {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const width = rect.width
        const height = rect.height
        const mouseXFromCenter = e.clientX - rect.left - width / 2
        const mouseYFromCenter = e.clientY - rect.top - height / 2
        mouseX.set(mouseXFromCenter / width)
        mouseY.set(mouseYFromCenter / height)
    }

    function handleMouseLeave() {
        mouseX.set(0)
        mouseY.set(0)
    }

    return (
        <div
            className="min-h-[500px] w-full flex items-center justify-center relative perspective-container"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            ref={ref}
            style={{
                perspective: "1000px",
            }}
        >
            {/* Ambient Background Shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <ElegantShape
                    delay={0.3}
                    width={600}
                    height={140}
                    rotate={12}
                    gradient="from-teal/20"
                    className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                />
                <ElegantShape
                    delay={0.5}
                    width={500}
                    height={120}
                    rotate={-15}
                    gradient="from-indigo-500/20"
                    className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
                />
                <ElegantShape
                    delay={0.4}
                    width={300}
                    height={80}
                    rotate={-8}
                    gradient="from-violet-500/20"
                    className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                />
            </div>

            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="relative h-96 w-96 flex items-center justify-center"
            >
                {/* Core Geometric Cube/Stack */}
                <div
                    className="absolute inset-0 bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-white/10 rounded-3xl shadow-2xl backdrop-blur-md"
                    style={{
                        transform: "translateZ(75px)",
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-teal/10 via-transparent to-transparent opacity-50 rounded-3xl" />
                    {/* Inner Circuit Pattern (CSS Grid) */}
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)", backgroundSize: "20px 20px" }}></div>
                </div>

                {/* Floating Elements */}
                <motion.div
                    className="absolute -top-12 -right-12 p-6 bg-navy-900/90 border border-teal/30 rounded-2xl shadow-[0_0_30px_rgba(100,255,218,0.15)] backdrop-blur-xl"
                    style={{
                        transform: "translateZ(150px)",
                    }}
                >
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-teal to-blue-500 flex items-center justify-center shadow-lg">
                            <span className="text-navy-900 font-bold text-xl">R</span>
                        </div>
                        <span className="text-slate-light font-mono text-sm font-bold">React</span>
                    </div>
                </motion.div>

                <motion.div
                    className="absolute -bottom-10 -left-10 p-5 bg-navy-900/90 border border-indigo-500/30 rounded-2xl shadow-[0_0_30px_rgba(99,102,241,0.15)] backdrop-blur-xl"
                    style={{
                        transform: "translateZ(120px)",
                    }}
                >
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-lg">AI</span>
                        </div>
                        <span className="text-slate-light font-mono text-xs font-bold">Powered</span>
                    </div>
                </motion.div>

                {/* Center Badge */}
                <div className="relative z-10 text-center pointer-events-none" style={{ transform: "translateZ(100px)" }}>
                    <div className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-slate-light to-slate-dark/20 tracking-tighter filter drop-shadow-lg">
                        PN
                    </div>
                    <div className="text-teal font-mono tracking-[0.3em] text-sm mt-2 font-bold uppercase">
                        Architect
                    </div>
                </div>

            </motion.div>
        </div>
    )
}
