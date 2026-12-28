import React from 'react'
import { Section } from '../components/ui/Section'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/motion'
import { Calendar, BookOpen, Code, Award } from 'lucide-react'

const timeline = [
    {
        year: '2024',
        title: 'Full Stack Developer',
        desc: 'Building production-ready apps with Next.js, handling backend logic, and integrating AI workflows.',
        icon: <Code size={16} />
    },
    {
        year: '2023',
        title: 'BCA Student',
        desc: 'Deepening computer science fundamentals: DSA, System Architecture, and Database Management.',
        icon: <BookOpen size={16} />
    },
    {
        year: '2022',
        title: 'First "Hello World"',
        desc: 'Started the coding journey. Built first responsive websites using HTML, CSS, and Vanilla JS.',
        icon: <Calendar size={16} />
    }
]

export const About = () => {
    return (
        <Section id="about" className="py-32 bg-navy-900">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="container mx-auto px-6 max-w-6xl"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Left Column: Authentic Story */}
                    <motion.div variants={fadeInUp}>
                        <div className="flex items-center gap-4 mb-8">
                            <span className="w-12 h-1 bg-teal rounded-full"></span>
                            <h2 className="text-4xl font-bold text-slate-light">About Me</h2>
                        </div>

                        <div className="space-y-6 text-slate text-lg leading-relaxed">
                            <p>
                                <span className="text-teal font-bold">Hello! I'm Piyush.</span> A self-starting developer who believes in the power of modern tools to build faster, better, and more efficiently.
                            </p>
                            <p>
                                My journey wasn't traditional. I didn't wait for a degree to start building. I dove headfirst into
                                <span className="text-slate-light font-bold"> React ecosystems</span> and <span className="text-slate-light font-bold">AI engineering</span> because I saw the potential to create real impact.
                            </p>
                            <p>
                                Today, I focus on building <strong className="text-teal">high-performance interfaces</strong> and learning the backend complexities of scalable systems. I am not just writing code; I am building digital assets.
                            </p>

                            <div className="pt-8 grid grid-cols-2 gap-4">
                                <div className="p-4 bg-navy-800 border border-navy-700 rounded flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                                    <Code className="text-teal" size={24} />
                                    <div>
                                        <div className="text-2xl font-bold text-slate-light">25+</div>
                                        <div className="text-xs font-mono text-teal">Projects</div>
                                    </div>
                                </div>
                                <div className="p-4 bg-navy-800 border border-navy-700 rounded flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                                    <Award className="text-teal" size={24} />
                                    <div>
                                        <div className="text-2xl font-bold text-slate-light">02</div>
                                        <div className="text-xs font-mono text-teal">Certifications</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Visual Timeline */}
                    <motion.div variants={fadeInUp} className="relative pl-8 border-l border-navy-700">
                        <h3 className="text-2xl font-bold text-slate-light mb-10">Learning Journey</h3>

                        <div className="space-y-12">
                            {timeline.map((item, idx) => (
                                <div key={idx} className="relative">
                                    {/* Timeline Node */}
                                    <div className="absolute -left-[41px] top-1 w-5 h-5 bg-navy-900 border-2 border-teal rounded-full flex items-center justify-center">
                                        <div className="w-2 h-2 bg-teal rounded-full"></div>
                                    </div>

                                    <div className="flex flex-col gap-2 group">
                                        <span className="text-teal font-mono text-sm tracking-widest">{item.year}</span>
                                        <h4 className="text-xl font-bold text-slate-light group-hover:text-teal transition-colors">
                                            {item.title}
                                        </h4>
                                        <p className="text-slate text-sm leading-relaxed max-w-md">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Resume CTA */}
                        <div className="mt-12">
                            <a href="/resume.pdf" download className="inline-flex items-center gap-2 text-teal font-bold hover:underline underline-offset-4">
                                View Full Resume <span>→</span>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </Section>
    )
}
