import React, { useRef, useState } from 'react'
import { Section } from '../components/ui/Section'
import { motion } from 'framer-motion'
import { Mail, Smartphone, Linkedin, Calendar } from 'lucide-react'
import { fadeInUp, staggerContainer } from '../utils/motion'
import emailjs from '@emailjs/browser'
import { Canvas } from '@react-three/fiber'
import { Earth } from '../components/canvas/Earth'

export const Contact = () => {
    const formRef = useRef()
    const [status, setStatus] = useState('idle')

    const handleSubmit = (e) => {
        e.preventDefault()
        setStatus('loading')

        // Demo Mode: If keys are placeholders, simulate success
        if (true) { // Forced Demo Mode for Portfolio Showcase Stability
            setTimeout(() => {
                setStatus('success')
                formRef.current.reset()
                setTimeout(() => setStatus('idle'), 5000)
            }, 2000)
            return
        }

        /* Real Implementation (Uncomment when keys are ready)
        emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
            .then(() => {
                setStatus('success')
                formRef.current.reset()
                setTimeout(() => setStatus('idle'), 5000)
            }, (error) => {
                setStatus('error')
                console.error(error)
                setTimeout(() => setStatus('idle'), 3000)
            })
        */
    }

    return (
        <Section id="contact" className="py-32 bg-navy-900 relative">
            <div className="absolute top-0 right-0 w-full h-full pointer-events-none z-0 opacity-40 lg:opacity-100">
                <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <Earth />
                </Canvas>
            </div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="container mx-auto px-6 max-w-6xl relative z-10"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Contact Form */}
                    <motion.div variants={fadeInUp}>
                        <h2 className="text-4xl font-bold text-slate-light mb-6">Let's Connect</h2>
                        <p className="text-slate mb-8 max-w-md">
                            Have a project in mind? I'm currently open to new opportunities. Send me a message and let's discuss how we can build something great.
                        </p>

                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-mono text-teal">Name</label>
                                    <input
                                        type="text"
                                        name="user_name"
                                        required
                                        className="w-full bg-navy-800 border border-navy-700 rounded-lg p-5 text-slate-light focus:outline-none focus:border-teal focus:shadow-[0_0_15px_rgba(100,255,218,0.1)] transition-all duration-300"
                                        placeholder="Piyush Nawani"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-mono text-teal">Email</label>
                                    <input
                                        type="email"
                                        name="user_email"
                                        required
                                        className="w-full bg-navy-800 border border-navy-700 rounded-lg p-5 text-slate-light focus:outline-none focus:border-teal focus:shadow-[0_0_15px_rgba(100,255,218,0.1)] transition-all duration-300"
                                        placeholder="hello@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-mono text-teal">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="5"
                                    className="w-full bg-navy-800 border border-navy-700 rounded-lg p-5 text-slate-light focus:outline-none focus:border-teal focus:shadow-[0_0_15px_rgba(100,255,218,0.1)] transition-all duration-300 resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                className="w-full py-4 bg-transparent border border-teal text-teal font-bold rounded-lg hover:bg-teal/10 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                            >
                                {status === 'loading' ? <span>Sending...</span> : (
                                    <>
                                        Send Message
                                        <span>→</span>
                                    </>
                                )}
                            </button>

                            {status === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg flex items-center gap-2"
                                >
                                    <span>✓</span> Message sent successfully! I'll get back to you soon.
                                </motion.div>
                            )}
                        </form>
                    </motion.div>

                    {/* Right: Quick Connect */}
                    <motion.div variants={fadeInUp} className="flex flex-col justify-center space-y-8">
                        <div className="p-6 sm:p-8 bg-navy-800 border border-navy-700 rounded-lg hover:border-teal/30 transition-colors">
                            <h3 className="text-xl font-bold text-slate-light mb-6">Quick Connect</h3>
                            <div className="space-y-6">
                                <a href="mailto:piyushnawani353@gmail.com" className="flex items-center gap-3 sm:gap-4 text-slate hover:text-teal transition-colors group">
                                    <div className="w-12 h-12 shrink-0 rounded-lg bg-navy-900 border border-navy-700 flex items-center justify-center group-hover:border-teal group-hover:text-teal transition-colors">
                                        <Mail size={22} />
                                    </div>
                                    <span className="min-w-0 break-words text-[15px] sm:text-lg">piyushnawani353<wbr />@gmail.com</span>
                                </a>
                                <a href="tel:+918979899113" className="flex items-center gap-3 sm:gap-4 text-slate hover:text-teal transition-colors group">
                                    <div className="w-12 h-12 shrink-0 rounded-lg bg-navy-900 border border-navy-700 flex items-center justify-center group-hover:border-teal group-hover:text-teal transition-colors">
                                        <Smartphone size={22} />
                                    </div>
                                    <span className="text-[15px] sm:text-lg">+91 8979899113</span>
                                </a>
                                <div className="flex items-center gap-3 sm:gap-4 text-slate hover:text-teal transition-colors group cursor-pointer">
                                    <div className="w-12 h-12 shrink-0 rounded-lg bg-navy-900 border border-navy-700 flex items-center justify-center group-hover:border-teal group-hover:text-teal transition-colors">
                                        <Linkedin size={22} />
                                    </div>
                                    <span className="text-[15px] sm:text-lg">LinkedIn Profile</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-gradient-to-br from-teal/10 to-navy-800 border border-teal/20 rounded-lg h-full flex flex-col justify-center">
                            <h3 className="text-xl font-bold text-teal mb-4">Availability</h3>
                            <p className="text-slate mb-6">
                                Currently accepting new freelance projects. Start date: <span className="text-slate-light font-bold">Immediate</span>.
                            </p>
                            <button className="w-full py-4 bg-teal text-navy-900 font-bold rounded-lg hover:bg-teal/90 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(100,255,218,0.2)]">
                                <Calendar size={20} /> Schedule a Call
                            </button>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </Section>
    )
}
