import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const ScrollRevealText = ({ children, className }) => {
    const container = useRef(null)

    useEffect(() => {
        const text = container.current
        const words = text.innerText.split(' ')
        text.innerHTML = ''

        words.forEach(word => {
            const span = document.createElement('span')
            span.innerText = word + ' '
            span.style.opacity = 0.1
            span.style.transition = 'opacity 0.2s'
            text.appendChild(span)
        })

        const spans = Array.from(text.children)

        gsap.to(spans, {
            scrollTrigger: {
                trigger: text,
                start: "top 80%",
                end: "bottom 50%",
                scrub: 1,
            },
            opacity: 1,
            stagger: 0.1,
            ease: "none"
        })

    }, [children])

    return (
        <p ref={container} className={className} style={{ display: 'flex', flexWrap: 'wrap' }}>
            {children}
        </p>
    )
}
