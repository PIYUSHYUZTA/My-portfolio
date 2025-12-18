import React from 'react'
import { Section } from '../components/ui/Section'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
// import { ArrowRight, Download, CheckCircle } from 'lucide-react'
import { fadeInUp, staggerContainer } from '../utils/motion'
import { HeroGeometric } from '../components/ui/HeroGeometric'
import { Magnetic } from '../components/ui/Magnetic'

export const Hero = () => {
  return (
    <Section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background elements - Adjusted to show 3D BG */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-navy-900/0 via-navy-900/10 to-navy-900 pointer-events-none z-0" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
      >
        {/* Text Content */}
        <div className="text-left">
          <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-6">
            <span className="text-teal font-mono text-sm tracking-widest uppercase bg-teal/10 px-3 py-1 rounded">
              Available for hire
            </span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal"></span>
            </span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold text-slate-light leading-tight mb-6">
            Building <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-blue-500">
              Digital Experiences
            </span>
          </motion.h1>

          <motion.div variants={fadeInUp} className="text-xl md:text-2xl text-slate mb-8 font-light min-h-[5rem] flex items-center">
            <TypeAnimation
              sequence={[
                'I build web solutions that drive real business results.',
                1500,
                'I architect scalable systems.',
                1500,
                'I design interactive user interfaces.',
                1500
              ]}
              wrapper="span"
              speed={70}
              repeat={Infinity}
              cursor={true}
            />
          </motion.div>

          <motion.p variants={fadeInUp} className="text-slate max-w-lg leading-relaxed mb-10 border-l-2 border-teal pl-6">
            Turning complex ideas into real-world business results using modern technologies and AI-driven workflows.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 mb-12">
            <Magnetic>
              <a href="#work" className="px-8 py-4 bg-teal text-navy-900 font-bold rounded-lg hover:bg-teal/90 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(100,255,218,0.2)] hover:shadow-[0_0_30px_rgba(100,255,218,0.4)] transform hover:-translate-y-1">
                View My Work <span>→</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/resume.pdf"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Resume is currently being updated by the owner. Please check back soon!");
                }}
                download
                className="px-8 py-4 bg-transparent border border-teal text-teal font-bold rounded-lg hover:bg-teal/10 transition-all flex items-center gap-2"
              >
                Download Resume <span>↓</span>
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex gap-6 text-sm font-mono text-slate-dark">
            <div className="flex items-center gap-2">
              <span className="text-teal">✓</span> 10+ Projects
            </div>
            <div className="flex items-center gap-2">
              <span className="text-teal">✓</span> 5-Star Rating
            </div>
          </motion.div>
        </div>

        {/* Visual Content */}
        <motion.div variants={fadeInUp} className="hidden lg:block relative w-full h-[600px] pointer-events-auto">
          <HeroGeometric badge="React" />
        </motion.div>

      </motion.div>
    </Section>
  )
}
