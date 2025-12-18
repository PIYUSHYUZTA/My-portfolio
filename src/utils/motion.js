export const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1] // Custom "Premium" Ease
        }
    }
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

// Agency-Grade "Alive" Jitter
export const jitterHover = {
    hover: {
        x: [-3, 3, -2, 2, -1, 1, 0], // Increased intensity (was -2, 2)
        y: [2, -2, 0],
        scale: 1.1, // Stronger lift (was 1.05)
        transition: {
            duration: 0.5,
            repeat: Infinity, // Continuous "nervous" energy while hovering
            repeatType: "mirror",
            ease: "easeInOut"
        }
    }
};

// Agency-Grade 3D Card Hover
export const cardHover3D = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" }
    },
    hover: {
        y: -15, // Stronger lift (was -10)
        scale: 1.05, // Stronger zoom (was 1.03)
        boxShadow: "0 25px 50px -12px rgba(100, 255, 218, 0.25)", // Intense teal glow
        borderColor: "rgba(100, 255, 218, 0.8)",
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 15
        }
    }
};
