import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react'

export const ProjectModal = ({ project, isOpen, onClose }) => {
    const [currentImgIndex, setCurrentImgIndex] = useState(0)

    useEffect(() => {
        if (isOpen) document.body.style.overflow = 'hidden'
        else document.body.style.overflow = 'auto'
        return () => document.body.style.overflow = 'auto'
    }, [isOpen])

    if (!isOpen || !project) return null

    const nextImage = () => {
        if (project.images && project.images.length > 0) {
            setCurrentImgIndex((prev) => (prev + 1) % project.images.length)
        }
    }

    const prevImage = () => {
        if (project.images && project.images.length > 0) {
            setCurrentImgIndex((prev) => (prev - 1 + project.images.length) % project.images.length)
        }
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="border w-full max-w-6xl max-h-[95vh] overflow-y-auto rounded-2xl shadow-2xl relative flex flex-col"
                    style={{
                        backgroundColor: 'var(--bg-dark)',
                        borderColor: 'var(--glass-border)',
                        color: 'var(--text-main)'
                    }}
                >
                    {/* Fixed Close Button */}
                    <button
                        onClick={onClose}
                        className="fixed top-6 right-6 z-50 p-2 rounded-full transition-colors border"
                        style={{
                            backgroundColor: 'var(--glass-bg)',
                            color: 'var(--text-main)',
                            borderColor: 'var(--glass-border)'
                        }}
                    >
                        <X size={24} />
                    </button>

                    {/* Header Banner */}
                    <div className="relative h-64 md:h-80 w-full shrink-0 overflow-hidden">
                        <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to top, var(--bg-dark), transparent)' }} />
                        <div className="absolute inset-0 bg-white/5" style={{ backgroundColor: project.color, opacity: 0.1 }}></div>
                        {/* Placeholder for project banner or fallback to color */}
                        {project.images && project.images[0] ? (
                            <img src={project.images[0]} alt="Banner" className="w-full h-full object-cover opacity-60" />
                        ) : (
                            <div className="w-full h-full" style={{ backgroundColor: project.color }} />
                        )}

                        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20">
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-mono border border-blue-500/30 mb-4">
                                    {project.category} Project
                                </span>
                                <h2 className="text-4xl md:text-6xl font-bold mb-2" style={{ color: 'var(--text-main)' }}>{project.title}</h2>
                                <p className="text-xl max-w-2xl" style={{ color: 'var(--text-muted)' }}>{project.description}</p>
                            </motion.div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Left Column: Main Content */}
                        <div className="lg:col-span-2 space-y-12">

                            {/* Problem & Solution */}
                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-2xl font-bold mb-4 border-l-4 border-red-500 pl-4" style={{ color: 'var(--text-main)' }}>The Challenge</h3>
                                    <p className="leading-relaxed text-lg" style={{ color: 'var(--text-muted)' }}>
                                        {project.challenge}
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-4 border-l-4 border-green-500 pl-4" style={{ color: 'var(--text-main)' }}>The Solution</h3>
                                    <p className="leading-relaxed text-lg" style={{ color: 'var(--text-muted)' }}>
                                        {project.solution}
                                    </p>
                                </div>
                            </div>

                            {/* Screenshots Carousel */}
                            <div className="space-y-4">
                                <h3 id="project-gallery" className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>Project Gallery</h3>
                                <div className="relative aspect-video bg-black/50 rounded-xl overflow-hidden border border-white/10 group">
                                    {/* Note: In a real app we would map real images. Using div placeholders with index for now if images fail to load or are placeholders */}
                                    {project.images && project.images.length > 0 ? (
                                        <div className="w-full h-full flex items-center justify-center bg-white/5 relative">
                                            <img
                                                src={project.images[currentImgIndex]}
                                                alt={`Screenshot ${currentImgIndex + 1}`}
                                                className="w-full h-full object-contain"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.nextSibling.style.display = 'flex';
                                                }}
                                            />
                                            {/* Fallback if image fails */}
                                            <div className="absolute inset-0 flex-col items-center justify-center hidden">
                                                <span className="text-slate-500 mb-2">Image Placeholder</span>
                                                <span className="text-xs text-slate-700">{project.images[currentImgIndex]}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-slate-500">
                                            No Images Available
                                        </div>
                                    )}

                                    {/* Navigation */}
                                    {project.images && project.images.length > 1 && (
                                        <>
                                            <button
                                                onClick={prevImage}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 [@media(pointer:coarse)]:opacity-100 transition-opacity hover:bg-black/80"
                                            >
                                                <ChevronLeft size={24} />
                                            </button>
                                            <button
                                                onClick={nextImage}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 [@media(pointer:coarse)]:opacity-100 transition-opacity hover:bg-black/80"
                                            >
                                                <ChevronRight size={24} />
                                            </button>
                                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                                {project.images.map((_, idx) => (
                                                    <div
                                                        key={idx}
                                                        className={`w-2 h-2 rounded-full transition-all ${idx === currentImgIndex ? 'bg-white w-4' : 'bg-white/30'}`}
                                                    />
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Key Features */}
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-6">Key Features</h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {project.features && project.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-white/5 border border-white/5">
                                            <CheckCircle className="text-blue-500 shrink-0 mt-1" size={18} />
                                            <span className="text-slate-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Sidebar */}
                        <div className="space-y-10">

                            {/* Actions */}
                            <div className="flex flex-col gap-4">
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (!project.links?.demo || project.links.demo === '#') {
                                            // Smart Fallback: Scroll to Gallery if images exist, else Contact
                                            if (project.images && project.images.length > 0) {
                                                const gallery = document.getElementById('project-gallery');
                                                if (gallery) {
                                                    gallery.scrollIntoView({ behavior: 'smooth' });
                                                    alert("Live demo not publicly deployed, but you can view the gallery screenshots below!");
                                                }
                                            } else {
                                                onClose();
                                                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                                alert("Live demo currently restricted. Please contact me for a walkthrough.");
                                            }
                                        } else {
                                            window.open(project.links.demo, '_blank');
                                        }
                                    }}
                                    className="btn-primary flex items-center justify-center gap-2 w-full text-center py-4 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer font-bold"
                                >
                                    <ExternalLink size={20} /> View Live Demo
                                </button>

                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (!project.links?.github || project.links.github === '#') {
                                            // User Request: "Directly access to me"
                                            onClose();
                                            setTimeout(() => {
                                                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                            }, 100);
                                            alert(`The source code for ${project.title} is private. Redirecting you to the contact form to request access.`);
                                        } else {
                                            window.open(project.links.github, '_blank');
                                        }
                                    }}
                                    className="px-6 py-4 rounded-full border border-white/10 hover:bg-white/5 transition-colors flex items-center justify-center gap-2 text-white w-full hover:border-teal/50 cursor-pointer font-medium"
                                >
                                    <Github size={20} /> View Source Code
                                </button>
                            </div>

                            {/* Tech Stack Details */}
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-white">Technologies Used</h3>
                                <div className="space-y-4">
                                    {project.technologies && project.technologies.map((tech, idx) => (
                                        <div key={idx} className="group">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-semibold text-white">{tech.name}</span>
                                            </div>
                                            <p className="text-sm text-slate-500">{tech.reason}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Results & Metrics */}
                            <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 space-y-6">
                                <h3 className="text-xl font-bold text-white">Results & Impact</h3>
                                <p className="text-sm text-slate-400">
                                    {project.results}
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    {project.metrics && project.metrics.map((m, i) => (
                                        <div key={i} className="text-center p-3 rounded bg-black/20">
                                            <div className="text-xl font-bold text-blue-400">{m.value}</div>
                                            <div className="text-xs text-slate-500 uppercase tracking-wider">{m.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}
