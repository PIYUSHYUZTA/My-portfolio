import React from 'react' // Deployment fix v3
import { Section } from '../components/ui/Section'
import { motion } from 'framer-motion'
import { WarpTunnel } from '../components/canvas/WarpTunnel'
import { Magnetic } from '../components/ui/Magnetic'
import { fadeInUp, staggerContainer } from '../utils/motion'
import { ShowreelModal } from '../components/ui/ShowreelModal'
import { Play } from 'lucide-react'
import { useState } from 'react'

export const Hero = () => {
  const [showreelOpen, setShowreelOpen] = useState(false)

  return (
    <Section id="home" className="h-screen flex items-center justify-center relative overflow-hidden p-0">

      {/* 1. THE WARP TUNNEL BACKGROUND */}
      <WarpTunnel />

      {/* 2. OVERLAY CONTENT (Editorial Style) */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full h-full flex flex-col items-center justify-center pointer-events-none"
      >
        <div className="container mx-auto px-6 text-center">

          {/* TOP LABEL */}
          <motion.div variants={fadeInUp} className="mb-4">
            <button
              onClick={() => setShowreelOpen(true)}
              className="pointer-events-auto inline-flex items-center gap-2 px-6 py-2 rounded-full border border-teal/30 bg-black/50 backdrop-blur-md text-teal font-mono text-sm tracking-[0.2em] uppercase hover:bg-teal/10 transition-colors cursor-pointer group"
            >
              <Play size={14} className="fill-teal group-hover:scale-125 transition-transform" />
              Watch Showreel
            </button>
          </motion.div>

          {/* MASSIVE TYPOGRAPHY */}
          <motion.h1
            variants={fadeInUp}
            className="font-bold leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mix-blend-overlay"
            style={{ fontSize: 'clamp(4rem, 15vw, 15rem)' }}
          >
            DIGITAL
          </motion.h1>

          <motion.h1
            variants={fadeInUp}
            className="font-bold leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-teal to-teal/50"
            style={{ fontSize: 'clamp(4rem, 15vw, 15rem)' }}
          >
            ARCHITECT
          </motion.h1>

          {/* SUBTEXT */}
          <motion.p variants={fadeInUp} className="mt-8 text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto font-light tracking-wide bg-black/40 backdrop-blur-sm p-4 rounded-xl border border-white/10">
            Building the future of web with <span className="text-teal font-bold">Warp Speed</span> precision.
          </motion.p>

          {/* CTA BUTTONS (Pointer Events Auto to clickable) */}
          <motion.div variants={fadeInUp} className="mt-12 flex gap-6 justify-center pointer-events-auto">
            <Magnetic>
              <a href="#work" className="px-10 py-5 bg-teal text-black font-bold text-lg rounded-full hover:scale-110 transition-transform shadow-[0_0_50px_rgba(100,255,218,0.5)]">
                Enter System
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="px-10 py-5 border border-white/20 bg-black/50 backdrop-blur-md text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all">
                Contact Me
              </a>
            </Magnetic>
          </motion.div>

        </div>
      </motion.div>

      {/* 3. VIGNETTE OVERLAY */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-80" />

      {/* 4. MODALS */}
      <ShowreelModal isOpen={showreelOpen} onClose={() => setShowreelOpen(false)} />

    </Section>
  )
}
