import React from 'react'
import { Section } from '../components/ui/Section'
import { motion } from 'framer-motion'
import { BookOpen, Code, GraduationCap, Calendar } from 'lucide-react'
import { FaReact, FaPython, FaHtml5, FaJs } from 'react-icons/fa'

const roadmap = [
    {
        role: "Full Stack Developer (Training)",
        place: "Self-Paced / Online",
        date: "2024 - Present",
        desc: "Deepening expertise in React ecosystem and backend logic. Building complex, production-ready applications like this portfolio to master modern web architecture.",
        tech: ["React", "Next.js", "Tailwind"]
    },
    {
        role: "BCA Student",
        place: "University",
        date: "2023 - Present",
        desc: "Building a strong foundation in Computer Science fundamentals, Data Structures, and Algorithms.",
        tech: ["DSA", "C++", "System Architecture"]
    },
    {
        role: "Web Development Foundations",
        place: "Coursework",
        date: "2023",
        desc: "Mastered the core pillars of the web: HTML, CSS, and JavaScript. Built first responsive websites.",
        tech: ["HTML5", "CSS3", "JavaScript"]
    },
    {
        role: "Python Programming",
        place: "Academic Project",
        date: "2022",
        desc: "Started coding journey with Python script automation and basic data handling.",
        tech: ["Python", "Scripting"]
    }
]

export const Experience = () => {
    return (
        <Section id="journey" className="py-24 bg-navy-900">
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center" data-aos="fade-up">
                My Learning <span className="text-blue-500">Journey</span>
            </h2>

            <div className="max-w-4xl mx-auto relative px-4">
                {/* Central Line */}
                <div className="absolute left-12 md:left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-white/10"></div>

                {roadmap.map((item, idx) => (
                    <motion.div
                        key={idx}
                        className={`relative flex items-center mb-12 flex-col md:flex-row ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        viewport={{ once: true }}
                    >
                        {/* Timeline Dot */}
                        <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-[#030305] z-10"></div>

                        {/* Content Spacer */}
                        <div className="w-full md:w-1/2"></div>

                        {/* Card */}
                        <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                            <div className="glass-card p-6 border border-white/5 hover:border-blue-500/30 transition-all group">
                                <div className="flex items-center gap-2 text-blue-400 font-mono text-xs mb-2 uppercase tracking-widest">
                                    <Calendar size={12} className="shrink-0" />
                                    <span>{item.date}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{item.role}</h3>
                                <h4 className="text-slate-400 font-medium mb-4 flex items-center gap-2 text-sm">
                                    <GraduationCap size={16} className="shrink-0" /> {item.place}
                                </h4>
                                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                                    {item.desc}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {item.tech.map((t, i) => (
                                        <span key={i} className="text-[10px] px-2 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 font-mono">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    )
}
