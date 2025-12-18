import React from 'react'
import { Section } from '../components/ui/Section'
import { Award, CheckCircle, ExternalLink } from 'lucide-react'

export const Certifications = () => {
    return (
        <Section id="certifications" className="py-20 bg-navy-900">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Certifications & <span className="text-teal">Credentials</span>
                    </h2>
                    <p className="text-lg text-slate-400">
                        Verified validation of technical expertise.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Prompt Engineering",
                            issuer: "Vanderbilt University",
                            status: "Verified",
                            image: "/assets/img/cert_prompt.png",
                            skills: ["LLM Optimization", "Zero-shot", "AI Flows"]
                        },
                        {
                            title: "Front-End Master",
                            issuer: "Meta",
                            status: "In Progress",
                            image: "/assets/img/cert_frontend.png",
                            skills: ["React Advanced", "State Management", "Performance"]
                        },
                        {
                            title: "Full Stack Expert",
                            issuer: "Industry Standard",
                            status: "Verified",
                            image: "/assets/img/cert_generic.png",
                            skills: ["System Design", "Database Arch.", "Scalability"]
                        }
                    ].map((cert, i) => (
                        <div key={i} className="glass-card p-0 overflow-hidden border border-white/10 group hover:border-teal/50 transition-all flex flex-col group" data-aos="fade-up" data-aos-delay={i * 100}>
                            {/* Image Header */}
                            <div className="h-40 bg-black/50 relative overflow-hidden flex items-center justify-center p-6">
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent z-10" />
                                <img src={cert.image} alt={cert.title} className="w-24 h-24 object-contain relative z-20 drop-shadow-[0_0_15px_rgba(100,255,218,0.3)] group-hover:scale-110 transition-transform duration-500" />
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-teal transition-colors">{cert.title}</h3>
                                        <p className="text-slate-400 text-sm">{cert.issuer}</p>
                                    </div>
                                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full border ${cert.status === 'Verified'
                                            ? 'bg-teal/10 text-teal border-teal/20'
                                            : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                                        }`}>
                                        {cert.status}
                                    </span>
                                </div>

                                <div className="mt-auto">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {cert.skills.map(skill => (
                                            <span key={skill} className="text-xs text-slate-300 bg-white/5 px-2 py-1 rounded">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <button className="w-full py-2 rounded border border-white/10 hover:bg-teal/10 hover:border-teal/30 transition-all text-sm text-white font-medium flex items-center justify-center gap-2">
                                        View Credential <ExternalLink size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}
