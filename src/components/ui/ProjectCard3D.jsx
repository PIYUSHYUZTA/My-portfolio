import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink, Github, Lock } from 'lucide-react'
import { cn } from '../../utils/cn'

export const ProjectCard3D = ({ project, index, onClick }) => {
    const ref = useRef(null)

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 })
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 })

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"])
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"])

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

    // Handle "Private" Repo Logic or Empty Links
    const handleLinkClick = (e, url, type) => {
        e.stopPropagation();
        if (!url || url === '#' || url === '') {
            e.preventDefault();
            alert(`This ${type} is currently private or in development. Contact me for access details.`);
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{
                perspective: 1000,
            }}
            className="w-full h-full"
        >
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={onClick}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="group relative h-full bg-navy-800 border-2 border-navy-700/50 hover:border-teal/50 rounded-xl transition-colors duration-500 cursor-pointer flex flex-col"
            >
                {/* 3D Floating Content - TECH STACK */}
                <div
                    style={{ transform: "translateZ(50px)" }}
                    className="absolute -top-4 -right-2 sm:-right-4 flex flex-col items-end gap-2 pointer-events-none z-20"
                >
                    {project.tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-navy-900/90 border border-teal/30 text-teal text-xs font-mono font-bold rounded-lg shadow-lg backdrop-blur-md">
                            {tag}
                        </span>
                    ))}
                </div>

                {/* VISUAL PLACEHOLDER (Top Half) */}
                <div
                    className="h-48 bg-navy-900/50 rounded-t-xl overflow-hidden relative group-hover:bg-navy-700/50 transition-colors"
                >
                    {/* Image or Placeholder - Use transform preserve-3d for depth */}
                    <div
                        style={{ transform: "translateZ(20px)" }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        {project.images?.[0] ? (
                            <img
                                src={project.images[0]}
                                alt={project.title}
                                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                            />
                        ) : (
                            <div className="text-6xl font-bold text-slate-dark/10 group-hover:text-teal/10 transition-colors select-none">
                                0{index + 1}
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-800 via-transparent to-transparent" />
                    </div>
                </div>

                {/* CONTENT (Bottom Half) */}
                <div className="p-6 flex-1 flex flex-col" style={{ transform: "translateZ(30px)" }}>
                    <h3 className="text-2xl font-bold text-slate-light mb-2 group-hover:text-teal transition-colors">
                        {project.title}
                    </h3>

                    <p className="text-slate text-sm leading-relaxed mb-6 line-clamp-3">
                        {project.desc}
                    </p>

                    {/* Actions - Floating above base */}
                    <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
                        <div className="flex gap-4">
                            <a
                                href={project.links?.github || '#'}
                                onClick={(e) => handleLinkClick(e, project.links?.github, "Repository")}
                                className="text-slate hover:text-white transition-colors flex items-center gap-2 hover:scale-110 transform"
                                title="View Source"
                            >
                                {(!project.links?.github || project.links?.github === '#') ? <Lock size={18} /> : <Github size={18} />}
                            </a>
                            <a
                                href={project.links?.demo || '#'}
                                onClick={(e) => handleLinkClick(e, project.links?.demo, "Live Demo")}
                                className="text-slate hover:text-teal transition-colors flex items-center gap-2 hover:scale-110 transform"
                                title="Live Demo"
                            >
                                <ExternalLink size={18} />
                            </a>
                        </div>

                        <span className="text-teal font-bold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            Case Study →
                        </span>
                    </div>
                </div>

                {/* Glare Effect */}
                <div
                    style={{
                        background: "radial-gradient(circle at center, rgba(100,255,218,0.1) 0%, transparent 70%)",
                        opacity: 0,
                        transform: "translateZ(0px)" // Base layer
                    }}
                    className="absolute inset-0 rounded-xl group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />
            </motion.div>
        </motion.div>
    )
}
