# Piyush Nawani - Interactive 3D Portfolio Platform

> **Status**: Beta Release (Ready for Review)
> **Version**: 2.0.0 (Ultra-Premium Architecture)

## 📋 Executive Summary
This project is a high-performance, immersive web application designed to showcase advanced software engineering capabilities. Unlike standard static portfolios, this platform utilizes a **hybrid rendering engine** combining WebGL (Three.js) for 3D logic visualization and DOM abstractions (React + GSAP) for cinematic UI interactions.

The objective was to build a system that reflects the price point of **₹50,000+** by demonstrating mastery over performance, aesthetics, and complex state management.

---

## 🏗 Technical Architecture

### Core Stack
- **Runtime**: React 19 (Latest) on Vite 6 (High-performance bundler)
- **Animation Engine**: 
    - **GSAP (GreenSock)**: Used for timeline-based sequencing (Preloader, ScrollTriggers).
    - **Framer Motion**: Handles physics-based interactions (Spring animations, Gesture tracking).
- **3D Engine**: 
    - **React Three Fiber (R3F)**: Declarative scene graph for the background "Logic Scene".
    - **Drei & Post-Processing**: Advanced shaders (Bloom, Depth of Field, Noise) for the "Glass" aesthetic.

### Key Features Implemented

#### 1. cinematic Initialization ("The Preloader")
- **Tech**: Custom React Hook + GSAP Timeline.
- **Function**: A deterministic loading sequence (0-100%) that ensures all 3D assets and fonts are hydrated before the user sees the interface. This prevents "layout shift" and establishes a premium feel immediately.

#### 2. The "Glassmorphism" Engine
- **Tech**: CSS3 Variables + Backdrop Filter API.
- **Function**: A dedicated style engine (`glass.css`) that creates real-time blurring and noise textures. This mimics OS-level design (like MacOS or VisionOS) rather than standard flat web design.

#### 3. Magnetic Interaction System
- **Tech**: Vector Math + Framer Motion Springs.
- **Function**: The `CustomCursor` component calculates delta vectors between the mouse and interactive elements, creating a "magnetic" pull effect that physically guides the user's hand to call-to-actions.

#### 4. Scrollytelling & Kinetic Typography
- **Tech**: GSAP ScrollTrigger.
- **Function**: Text doesn't just sit on the page; it captures scroll events to reveal itself character-by-character or via opacity gradients, turning the act of reading into an interactive journey.

---

## 🚀 Setup & Deployment Instructions

### Prerequisites
- Node.js v18+
- NPM v9+

### Installation
```bash
# 1. Install dependencies (Clean install recommended)
npm ci

# 2. Start Development Server (Hot Module Replacement active)
npm run dev
```

### Production Build
```bash
# Compile and optimize assets
npm run build

# Preview production build locally
npm run preview
```

---

## 🧪 For Reviewers (Seniors)
**Focus Areas for Inspection:**
1.  **`src/components/canvas/LogicScene.jsx`**: Check how we optimized the particle system count (800 particles) to maintain 60FPS on mid-range devices using `useMemo` and direct buffer manipulation.
2.  **`src/styles/glass.css`**: Review the tokenized CSS variables for the glass effect—this allows for system-wide theme changes (Dark/Light mode) in seconds.
3.  **`src/sections/Projects.jsx`**: Observe the "Editorial" layout shift. We avoided the generic "Card" pattern for a more mature, list-based view with dynamic hover previews.

---

*Architected by Piyush Nawani.*
