import React, { useState } from 'react'
import { Section } from '../components/ui/Section'
import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp, cardHover3D } from '../utils/motion'
import { ProjectModal } from '../components/ui/ProjectModal'
import { ProjectCard3D } from '../components/ui/ProjectCard3D'

const projects = [
    {
        title: "Algorithm Game Suite",
        desc: "Interactive console gaming platform teaching DSA concepts through AI opponents. Features Minimax algorithms and real-time complexity analysis.",
        category: "EdTech",
        tags: ["C++", "DSA", "Game Dev"],
        links: { demo: "#", github: "#" },
        featured: true,
        color: "#64ffda",
        challenge: "Students often find Data Structures and Algorithms abstract and boring. The challenge was to gamify complex concepts like Minimax and Alpha-Beta pruning in a way that is interactive and visually demonstrative in a terminal environment.",
        solution: "I built a C++ console-based gaming suite where users play classic games (Tic-Tac-Toe, Sudoku) against an AI. The AI's decision-making process is visualized in real-time, showing the recursion tree and 'thinking' time, effectively teaching time complexity.",
        features: [
            "Minimax Algorithm with Alpha-Beta Pruning",
            "Real-time Complexity Analysis Visualization",
            "Multiple Difficulty Levels (Depth controlled)",
            "Clean Console UI with Color Coding"
        ],
        technologies: [
            { name: "C++", reason: "For high-performance recursive calculations" },
            { name: "Standard Template Library", reason: "Efficient data handling" },
            { name: "Windows API", reason: "Console manipulation and coloring" }
        ],
        results: "Used by 50+ peers to understand recursion. Reduced concept grasp time by ~40% for visual learners.",
        metrics: [
            { value: "40%", label: "Faster Learning" },
            { value: "O(b^d)", label: "Optimization" },
            { value: "50+", label: "Active Users" },
            { value: "0ms", label: "Latency" }
        ],
        images: ["https://placehold.co/1200x800/112240/64ffda?text=Algorithm+Suite+Console", "https://placehold.co/1200x800/0a192f/64ffda?text=Game+Logic+Tree"]
    },
    {
        title: "Sentiment Analysis Engine",
        desc: "AI-powered tool detecting sarcasm and emotional nuance in social media text. Utilizes VADER lexicon combined with fine-tuned transformers.",
        category: "AI/ML",
        tags: ["Python", "NLP", "Machine Learning"],
        links: { demo: "#", github: "#" },
        featured: true,
        color: "#3b82f6",
        challenge: "Text data on social media is noisy, full of slang, and often sarcastic. Traditional keyword-based sentiment analysis fails to catch these nuances, leading to inaccurate brand monitoring stats.",
        solution: "Developed a hybrid model combining the VADER lexicon for speed with a fine-tuned BERT transformer for context. The engine specifically checks for 'contrastive' sarcasm patterns (positive words in negative contexts).",
        features: [
            "Hybrid VADER + Transformer Architecture",
            "Real-time Twitter/X API Stream Processing",
            "Sarcasm Detection Module (Contrastive)",
            "Visual Dashboard for Sentiment Trends"
        ],
        technologies: [
            { name: "Python", reason: "Core logic and ML ecosystem" },
            { name: "NLTK & VADER", reason: "Lexical analysis" },
            { name: "HuggingFace", reason: "Transformer models" },
            { name: "Flask", reason: "API endpoint serving" }
        ],
        results: "Achieved 82% accuracy on the Sarcasm Corpus V2, outperforming baseline models by 12%. Capable of processing 500 tweets/second.",
        metrics: [
            { value: "82%", label: "Accuracy" },
            { value: "500", label: "Tweets/Sec" },
            { value: "12%", label: "Improvement" },
            { value: "24/7", label: "Uptime" }
        ],
        images: ["https://placehold.co/1200x800/112240/3b82f6?text=Sentiment+Dashboard", "https://placehold.co/1200x800/0a192f/3b82f6?text=Transformer+Metrics"]
    },
    {
        title: "E-Commerce Dashboard",
        desc: "Admin panel for managing inventory and visualizing sales data. Includes real-time websocket updates and comprehensive layout.",
        category: "Web App",
        tags: ["React", "Chart.js", "Firebase"],
        links: { demo: "#", github: "#" },
        featured: false,
        color: "#f59e0b",
        challenge: "Store owners need a unified view of inventory and sales without refreshing the page. Latency in stock updates can lead to overselling.",
        solution: "Built a Single Page Application (SPA) using React and Firebase Firestore. Implemented real-time listeners (WebSockets) to push stock changes instantly to the dashboard without polling.",
        features: [
            "Real-time Inventory Sync (WebSockets)",
            "Interactive Sales Charts (Chart.js)",
            "Dark/Light Mode Toggle",
            "Role-based Access Control"
        ],
        technologies: [
            { name: "React + Vite", reason: "Fast frontend performance" },
            { name: "Firebase", reason: "Real-time NoSQL database" },
            { name: "Chart.js", reason: "Data visualization" },
            { name: "Tailwind CSS", reason: "Responsive styling" }
        ],
        results: "Eliminated overselling incidents completely during testing. Reduced admin management time by 50% vs legacy spreadsheets.",
        metrics: [
            { value: "0ms", label: "Sync Delay" },
            { value: "50%", label: "Time Saved" },
            { value: "100%", label: "Reliability" },
            { value: "4.8/5", label: "UX Score" }
        ],
        images: ["https://placehold.co/1200x800/112240/f59e0b?text=Admin+Dashboard+UI", "https://placehold.co/1200x800/0a192f/f59e0b?text=Sales+Charts"]
    },
    {
        title: "Task Master AI",
        desc: "Productivity app using GenAI to prioritize daily todo lists based on urgency and importance matrices.",
        category: "SaaS",
        tags: ["Next.js", "OpenAI API", "Tailwind"],
        links: { demo: "#", github: "#" },
        featured: false,
        color: "#10b981",
        challenge: "Users are overwhelmed by long todo lists and struggle to prioritize effectively (Eisenhower Matrix). Manual sorting is tedious.",
        solution: "Created a task manager that integrates OpenAI's GPT-4. Users dump raw tasks, and the AI parses, categorizes, and ranks them automatically based on urgency and impact keywords.",
        features: [
            "Natural Language Task Entry",
            "AI-Driven Priority Sorting",
            "Eisenhower Matrix Visualization",
            "Drag and Drop Reordering"
        ],
        technologies: [
            { name: "Next.js", reason: "SSR and API routes" },
            { name: "OpenAI API", reason: "Logic reasoning" },
            { name: "Dnd-Kit", reason: "Drag & drop interactions" }
        ],
        results: "Beta users reported clearing 30% more impactful tasks per week. Featured in local productivity hackathon.",
        metrics: [
            { value: "30%", label: "Productivity" },
            { value: "1.5s", label: "Sort Time" },
            { value: "95%", label: "User Return" },
            { value: "Top 3", label: "Hackathon" }
        ],
        images: ["https://placehold.co/1200x800/112240/10b981?text=Task+Master+App", "https://placehold.co/1200x800/0a192f/10b981?text=AI+Sorting+Logic"]
    },
    {
        title: "Crypto Tracker",
        desc: "Real-time cryptocurrency price tracking with alert system using Binance Websockets and responsive visual charts.",
        category: "FinTech",
        tags: ["React", "WebSocket", "API"],
        links: { demo: "#", github: "#" },
        featured: false,
        color: "#8b5cf6",
        challenge: "Crypto markets move fast. Standard APIs with 1-min limits aren't enough for day traders who need second-by-second updates.",
        solution: "Leveraged Binance's public WebSocket stream to feed live price data directly into the UI. Implemented a client-side alert system that triggers sound notifications when thresholds are crossed.",
        features: [
            "Sub-second Price Updates",
            "Custom Price Alerts (Audio)",
            "Live Candlestick Charts",
            "Watchlist Persistence"
        ],
        technologies: [
            { name: "React", reason: "UI Rendering" },
            { name: "WebSockets", reason: "Live Data Feed" },
            { name: "Recharts", reason: "Financial Charting" }
        ],
        results: "Capable of tracking 50+ pairs simultaneously with zero UI lag. Reliable alerts verified during high volatility periods.",
        metrics: [
            { value: "<100ms", label: "Latency" },
            { value: "50+", label: "Pairs" },
            { value: "100%", label: "Real-time" },
            { value: "0", label: "API Cost" }
        ],
        images: ["https://placehold.co/1200x800/112240/8b5cf6?text=Crypto+Tracker+UI", "https://placehold.co/1200x800/0a192f/8b5cf6?text=Live+Charts"]
    },
    {
        title: "Portfolio V1",
        desc: "First iteration of personal branding site built with raw HTML/CSS to benchmark progress.",
        category: "Design",
        tags: ["HTML", "CSS", "Design"],
        links: { demo: "#", github: "#" },
        featured: false,
        color: "#ec4899",
        challenge: "To understand the fundamentals of web rendering without relying on frameworks like React or libraries like Bootstrap.",
        solution: "Hand-coded a responsive layout using CSS Grid and Flexbox. Implemented vanilla JavaScript for basic interactions like mobile menu toggling.",
        features: [
            "Semantic HTML5 Structure",
            "Pure CSS Animations",
            "No External Dependencies",
            "100 Lighthouse Score"
        ],
        technologies: [
            { name: "HTML5", reason: "Structure" },
            { name: "CSS3", reason: "Styling" },
            { name: "Vanilla JS", reason: "Logic" }
        ],
        results: "Provided a solid foundation in the DOM and Box Model. Served as a benchmark to appreciate modern tools like Tailwind and React.",
        metrics: [
            { value: "100", label: "Perf Score" },
            { value: "2kb", label: "JS Size" },
            { value: "0", label: "Dependencies" },
            { value: "2022", label: "Year" }
        ],
        images: ["https://placehold.co/1200x800/112240/ec4899?text=Portfolio+V1+Design", "https://placehold.co/1200x800/0a192f/ec4899?text=CSS+Grid+Layout"]
    }
]

export const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null)

    return (
        <Section id="work" className="py-32 bg-navy-900">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="container mx-auto px-6 max-w-7xl"
            >
                <motion.div variants={fadeInUp} className="mb-20">
                    <h2 className="text-5xl font-bold text-slate-light mb-4">
                        Selected <span className="text-teal">Works</span>
                    </h2>
                    <p className="text-slate font-light max-w-xl">
                        A collection of projects where I've turned complex problems into elegant solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <ProjectCard3D
                            key={idx}
                            project={project}
                            index={idx}
                            onClick={() => setSelectedProject(project)}
                        />
                    ))}
                </div>
            </motion.div>

            {selectedProject && (
                <ProjectModal
                    isOpen={!!selectedProject}
                    onClose={() => setSelectedProject(null)}
                    project={selectedProject}
                />
            )}
        </Section>
    )
}
