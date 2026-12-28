import React, { useEffect, useState, useRef } from 'react'
import { Section } from '../components/ui/Section'
import { Trophy, Users, Code, Clock } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

const stats = [
    {
        icon: Code,
        value: 10,
        suffix: "+",
        label: "Projects Delivered",
        color: "#3b82f6"
    },
    {
        icon: Trophy,
        value: 2,
        suffix: "",
        label: "Certifications",
        color: "#10b981"
    },
    {
        icon: Users,
        value: 1,
        suffix: "",
        label: "Active Learner",
        color: "#f59e0b"
    },
    {
        icon: Clock,
        value: 99,
        suffix: "%",
        label: "On-Time Delivery",
        color: "#8b5cf6"
    }
]

const Counter = ({ value, duration = 2 }) => {
    const [count, setCount] = useState(0)
    const nodeRef = useRef(null)
    const isInView = useInView(nodeRef, { once: true, margin: "-100px" })

    useEffect(() => {
        if (!isInView) return

        let startTime
        let animationFrame

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp
            const progress = timestamp - startTime
            const percentage = Math.min(progress / (duration * 1000), 1)

            setCount(Math.floor(percentage * value))

            if (percentage < 1) {
                animationFrame = requestAnimationFrame(animate)
            }
        }

        animationFrame = requestAnimationFrame(animate)

        return () => cancelAnimationFrame(animationFrame)
    }, [value, duration, isInView])

    return <span ref={nodeRef}>{count}</span>
}

export const Achievements = () => {
    return (
        <Section id="achievements" className="py-20 bg-navy-900 relative">
            <div className="container mx-auto px-4">
                <div className="bg-[#112240]/50 backdrop-blur-md border border-[#233554] rounded-3xl p-6 sm:p-8 md:p-12">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-8 md:gap-12">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center group">
                                <div
                                    className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors"
                                    style={{ color: stat.color }}
                                >
                                    <stat.icon size={24} className="md:w-8 md:h-8" />
                                </div>

                                <h3 className="text-3xl md:text-5xl font-bold text-white mb-2 flex items-center justify-center gap-1">
                                    <Counter value={stat.value} />
                                    <span className="text-blue-500">{stat.suffix}</span>
                                </h3>

                                <p className="text-xs sm:text-sm md:text-base text-slate-400 font-medium uppercase tracking-wider">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    )
}
