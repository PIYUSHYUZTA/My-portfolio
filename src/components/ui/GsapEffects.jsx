import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const GsapMagnetic = ({ children, strength = 0.5 }) => {
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const xTo = gsap.quickTo(element, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
        const yTo = gsap.quickTo(element, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const { height, width, left, top } = element.getBoundingClientRect();

            const x = clientX - (left + width / 2);
            const y = clientY - (top + height / 2);

            xTo(x * strength);
            yTo(y * strength);
        };

        const handleMouseLeave = () => {
            xTo(0);
            yTo(0);
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            element.removeEventListener("mousemove", handleMouseMove);
            element.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [strength]);

    return React.cloneElement(children, { ref });
};

export const GsapTextReveal = ({ children, className, delay = 0 }) => {
    const textRef = useRef(null);

    useEffect(() => {
        const chars = textRef.current.innerText.split("");
        textRef.current.innerHTML = "";

        chars.forEach(char => {
            const span = document.createElement("span");
            span.innerText = char;
            span.style.display = "inline-block";
            span.style.opacity = "0";
            span.style.transform = "translateY(50px)";
            if (char === " ") span.style.width = "0.3em";
            textRef.current.appendChild(span);
        });

        const spans = textRef.current.querySelectorAll("span");

        gsap.to(spans, {
            y: 0,
            opacity: 1,
            stagger: 0.05,
            duration: 1,
            ease: "power4.out",
            delay: delay
        });

    }, [children, delay]);

    return <div ref={textRef} className={className} style={{ overflow: "hidden" }}>{children}</div>;
};
