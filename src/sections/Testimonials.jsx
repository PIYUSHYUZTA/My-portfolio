import React, { useEffect, useState, useRef } from 'react'
import { Section } from '../components/ui/Section'
import { Quote, Star } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
    {
        name: "Rahul Sharma",
        role: "CEO @ TechCorp",
        content: "Piyush delivered our e-commerce site 2 weeks ahead of schedule. His attention to detail and technical expertise is outstanding.",
        rating: 5,
        project: "E-commerce Platform"
    },
    {
        name: "Sarah Jenkins",
        role: "Product Manager",
        content: "The complex logic for our manufacturing dashboard was handled flawlessly. A true problem solver.",
        rating: 5,
        project: "Industrial IoT Dashboard"
    },
    {
        name: "Amit Patel",
        role: "Founder, StartupX",
        content: "We raised our seed round thanks to the MVP Piyush built. The investors loved the smooth UI.",
        rating: 5,
        project: "SaaS MVP"
    }
]

export const Testimonials = () => {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    return (
        <Section id="testimonials" className="py-20 overflow-hidden bg-navy-900">
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center" data-aos="fade-up">
                Client <span className="text-blue-500">Stories</span>
            </h2>

            <div className="max-w-4xl mx-auto relative h-[480px] sm:h-[400px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5 }}
                        className="glass-card p-8 md:p-12 w-full absolute"
                    >
                        <Quote size={48} className="text-blue-500/20 mb-6 mx-auto" />

                        <p className="text-xl md:text-2xl text-center text-slate-300 italic mb-8 leading-relaxed">
                            "{testimonials[index].content}"
                        </p>

                        <div className="flex flex-col items-center gap-4">
                            <div className="flex gap-1">
                                {[...Array(testimonials[index].rating)].map((_, i) => (
                                    <Star key={i} size={20} className="fill-yellow-500 text-yellow-500" />
                                ))}
                            </div>

                            <div className="text-center">
                                <h4 className="text-xl font-bold text-white">{testimonials[index].name}</h4>
                                <p className="text-blue-400 font-mono text-sm">{testimonials[index].role}</p>
                                <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider">{testimonials[index].project}</p>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Progress Indicators */}
                <div className="absolute -bottom-12 flex gap-3">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-blue-500" : "w-2 bg-slate-600 hover:bg-slate-500"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </Section>
    )
}
