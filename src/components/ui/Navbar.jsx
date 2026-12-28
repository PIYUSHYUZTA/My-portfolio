import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiSun, FiMoon, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { Magnetic } from './Magnetic'

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [isDark, setIsDark] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('theme')
            return saved ? saved === 'dark' : true
        }
        return true
    })

    // Handle Scroll for Sticky Navbar Style
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Handle Theme Toggle
    useEffect(() => {
        if (!isDark) {
            document.body.classList.add('light-mode')
            localStorage.setItem('theme', 'light')
        } else {
            document.body.classList.remove('light-mode')
            localStorage.setItem('theme', 'dark')
        }
    }, [isDark])

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Work', href: '#work' }, // Fixed ID match
        { name: 'Contact', href: '#contact' }
    ]

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between transition-all duration-300 ${scrolled
                    ? 'backdrop-blur-md bg-navy-900/90 border-b border-teal/10 shadow-lg'
                    : 'bg-transparent border-transparent'
                    }`}
            >
                {/* Logo */}
                <a href="#" className="text-2xl font-bold font-mono tracking-tighter text-slate-light z-50">
                    PN<span className="text-teal">.</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map(link => (
                        <Magnetic key={link.name}>
                            <a
                                href={link.href}
                                className="text-sm font-medium transition-colors uppercase tracking-widest hover:text-teal text-slate-light block px-2 py-2"
                            >
                                {link.name}
                            </a>
                        </Magnetic>
                    ))}

                    <Magnetic>
                        <button
                            onClick={() => {
                                const element = document.getElementById('contact');
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth' });
                                } else {
                                    console.error("Contact section not found");
                                }
                            }}
                            className="px-5 py-2 rounded-full bg-teal hover:bg-teal/90 text-navy-900 font-bold text-sm transition-all shadow-[0_0_15px_rgba(100,255,218,0.3)] hover:shadow-[0_0_25px_rgba(100,255,218,0.5)] transform hover:-translate-y-0.5 cursor-pointer"
                        >
                            Hire Me
                        </button>
                    </Magnetic>

                    {/* Theme Toggle */}
                    <button
                        onClick={() => setIsDark(!isDark)}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white"
                        aria-label="Toggle Theme"
                    >
                        {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-white z-50"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>
            </motion.nav>

            {/* Mobile Fullscreen Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-black flex flex-col items-center gap-8 overflow-y-auto py-6 [@media(max-height:560px)]:pt-20 md:hidden"
                    >
                        {navLinks.map((link, idx) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="first:mt-auto text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600"
                            >
                                {link.name}
                            </a>
                        ))}

                        <a
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="px-8 py-3 rounded-full bg-blue-600 text-white font-bold text-xl mt-4"
                        >
                            Hire Me
                        </a>

                        <div className="flex gap-6 mt-8 mb-auto">
                            <a href="#" className="text-slate-400 hover:text-white"><FiGithub size={24} /></a>
                            <a href="#" className="text-slate-400 hover:text-white"><FiLinkedin size={24} /></a>
                            <a href="#" className="text-slate-400 hover:text-white"><FiMail size={24} /></a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
