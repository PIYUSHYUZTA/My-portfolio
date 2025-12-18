import React from 'react';
import { Section } from '../components/ui/Section';
import { FaReact, FaNodeJs, FaPython, FaGithub, FaHtml5, FaCss3Alt, FaChartLine, FaServer, FaBrain, FaStar } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiJavascript } from 'react-icons/si';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp, jitterHover } from '../utils/motion';

const StarRating = ({ rating }) => {
    return (
        <div className="flex gap-0.5 mt-2">
            {[...Array(5)].map((_, i) => (
                <FaStar
                    key={i}
                    size={10}
                    className={i < rating ? "text-teal" : "text-navy-600/50"}
                />
            ))}
        </div>
    );
};

export const Skills = () => {
    // ... (Data structure same directly reused)
    const skillGroups = [
        {
            title: "Core Proficiency",
            desc: "Daily Drivers",
            skills: [
                { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26', rating: 5 },
                { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6', rating: 5 },
                { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E', rating: 4 },
                { name: 'React', icon: <FaReact />, color: '#61DAFB', rating: 5 },
                { name: 'Github', icon: <FaGithub />, color: '#ffffff', rating: 4 },
                { name: 'Python', icon: <FaPython />, color: '#3776AB', rating: 4 },
                { name: 'Prompt Eng.', icon: <FaBrain />, color: '#10b981', rating: 5 },
            ]
        },
        {
            title: "Active Learning",
            desc: "Expanding Horizons",
            skills: [
                { name: 'Data Analytics', icon: <FaChartLine />, color: '#f59e0b', rating: 3 },
                { name: 'DevOps', icon: <FaServer />, color: '#8b5cf6', rating: 2 },
            ]
        },
        {
            title: "Web Toolkit",
            desc: "Familiar Stack",
            skills: [
                { name: 'Next.js', icon: <SiNextdotjs />, color: '#ffffff', rating: 3 },
                { name: 'Tailwind', icon: <SiTailwindcss />, color: '#06B6D4', rating: 4 },
                { name: 'Node.js', icon: <FaNodeJs />, color: '#339933', rating: 3 },
            ]
        }
    ];

    return (
        <Section id="skills" className="py-32 relative bg-navy-900">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal/5 rounded-full blur-[120px] pointer-events-none" />

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="container mx-auto px-6 max-w-7xl relative z-10"
            >
                <motion.div variants={fadeInUp} className="text-center mb-20">
                    <h2 className="text-5xl font-bold text-slate-light mb-4">
                        Technical <span className="text-teal">Arsenal</span>
                    </h2>
                    <p className="text-slate font-light">
                        A verified stack of technologies I use to architect scalable solutions.
                    </p>
                </motion.div>

                <div className="space-y-16">
                    {skillGroups.map((group) => (
                        <div key={group.title}>
                            <h3 className="text-2xl font-bold text-slate-light mb-8 flex items-center gap-4 border-b border-navy-700 pb-4">
                                <span className="w-2 h-8 bg-teal rounded-full"></span>
                                {group.title}
                                <span className="text-sm font-normal text-slate ml-auto font-mono opacity-60">
                                    {group.desc}
                                </span>
                            </h3>

                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {group.skills.map((skill) => (
                                    <motion.div
                                        key={skill.name}
                                        variants={fadeInUp}
                                        whileHover={jitterHover.hover}
                                        className="bg-navy-800 border border-navy-700 rounded-lg p-6 flex flex-col items-center gap-4 cursor-pointer hover:border-teal hover:shadow-[0_0_20px_rgba(100,255,218,0.1)] transition-all h-full justify-between"
                                    >
                                        <div className="text-4xl mt-2" style={{ color: skill.color }}>
                                            {skill.icon}
                                        </div>
                                        <div className="text-center">
                                            <h4 className="font-bold text-slate-light mb-2">{skill.name}</h4>
                                            <StarRating rating={skill.rating} />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
};
