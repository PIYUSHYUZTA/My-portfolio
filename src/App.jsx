import { useState, useEffect } from 'react'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Contact } from './sections/Contact'
import { Testimonials } from './sections/Testimonials'
import { Achievements } from './sections/Achievements'
import { Experience } from './sections/Experience'
import { Certifications } from './sections/Certifications'
import { CustomCursor } from './components/ui/CustomCursor'
import { Navbar } from './components/ui/Navbar'
import { HackerPreloader } from './components/ui/HackerPreloader'
import { ScrollToTop } from './components/ui/ScrollToTop'
import { SmoothScroll } from './components/ui/SmoothScroll'
import { LogicScene } from './components/canvas/LogicScene'
import { GrainEffect } from './components/ui/GrainEffect'

import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { AnimatePresence, motion } from 'framer-motion'

export default function App() {
  const [loading, setLoading] = useState(true)

  // Ensure dark mode on load
  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <>
      <CustomCursor />

      <AnimatePresence mode="wait">
        {loading && <HackerPreloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <GrainEffect />
          {/* <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'none' }}>
            <Canvas camera={{ position: [0, 0, 1] }}>
              <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            </Canvas>
          </div> */}

          <SmoothScroll>
            {/* 3D Background Layer */}
            <div className="fixed inset-0 z-0 pointer-events-none">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ antialias: false }} dpr={[1, 1.5]}>
                <LogicScene />
              </Canvas>
            </div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              <Navbar />
              <Hero />
              <About />
              <Experience />
              <Projects />
              <Testimonials />
              <Skills />
              <Certifications />
              <Achievements />
              <Contact />
              <ScrollToTop />
            </div>
          </SmoothScroll>
        </motion.div>
      )}
    </>
  )
}
