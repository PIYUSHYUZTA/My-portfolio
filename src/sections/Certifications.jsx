import React from 'react'
import { Section } from '../components/ui/Section'
import { Award, CheckCircle, ExternalLink } from 'lucide-react'

export const Certifications = () => {
    return (
        <Section id="certifications" className="py-20 bg-navy-900">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Certifications & <span className="text-blue-500">Credentials</span>
                    </h2>
                    <p className="text-lg text-slate-400">
                        Verified validation of technical expertise.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Certificate Card 1 */}
                    <div className="glass-card p-8 border border-white/10 group hover:border-blue-500/50 transition-all" data-aos="fade-right">
                        <div className="flex items-start justify-between mb-6">
                            <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                                <Award size={32} />
                            </div>
                            <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-wider rounded-full border border-green-500/20">
                                Verified
                            </span>
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-2">Prompt Engineering</h3>
                        <p className="text-slate-400 text-sm mb-6">Vanderbilt University (Coursera)</p>

                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center gap-3 text-slate-300 text-sm">
                                <CheckCircle size={16} className="text-blue-500 shrink-0" />
                                Advanced LLM Context Optimization
                            </li>
                            <li className="flex items-center gap-3 text-slate-300 text-sm">
                                <CheckCircle size={16} className="text-blue-500 shrink-0" />
                                Zero-shot & Few-shot Implementation
                            </li>
                            <li className="flex items-center gap-3 text-slate-300 text-sm">
                                <CheckCircle size={16} className="text-blue-500 shrink-0" />
                                Generative AI Workflows
                            </li>
                        </ul>

                        <button className="w-full py-3 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-white font-medium flex items-center justify-center gap-2">
                            View Credential <ExternalLink size={16} />
                        </button>
                    </div>

                    {/* Placeholder / Next Cert */}
                    <div className="glass-card p-8 border border-white/5 bg-white/5 flex flex-col items-center justify-center text-center opacity-75" data-aos="fade-left">
                        <div className="p-4 bg-slate-800 rounded-full mb-4 animate-pulse">
                            <Award size={32} className="text-slate-500" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-300 mb-2">Advanced React Patterns</h3>
                        <p className="text-slate-500 text-sm mb-4">Meta Front-End Certificate</p>
                        <span className="px-4 py-1.5 bg-yellow-500/10 text-yellow-500 text-xs font-bold uppercase tracking-wider rounded-full border border-yellow-500/20">
                            In Progress
                        </span>
                    </div>
                </div>
            </div>
        </Section>
    )
}
