import React from 'react'
import { motion } from 'framer-motion'

export const Section = ({ children, id, className = "" }) => {
    return (
        <section id={id} className={`section ${className}`}>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.15,
                            delayChildren: 0.2
                        }
                    }
                }}
                className="container"
            >
                {children}
            </motion.div>
        </section>
    )
}
