/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Premium Navy Palette (Mapped to CSS Variables for Theming)
                navy: {
                    900: 'var(--bg-primary)',   // Main layout bg
                    800: 'var(--bg-secondary)', // Card bg
                    700: 'var(--bg-tertiary)',  // Borders
                    600: '#233554', // Legacy
                },
                // Slate Text Palette
                slate: {
                    light: 'var(--text-primary)', // Headings
                    DEFAULT: 'var(--text-secondary)', // Body text
                    dark: '#495670',
                },
                // Accent Teal
                teal: {
                    DEFAULT: 'var(--accent-teal)',
                    glow: 'var(--accent-glow)',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['Fira Code', 'monospace'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                'neon': '0 0 10px rgba(100, 255, 218, 0.5), 0 0 20px rgba(100, 255, 218, 0.3)',
            }
        },
    },
    plugins: [],
}
