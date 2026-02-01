import React from 'react';
import { ArrowRight, Bot, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Ambience */}
            <div className="glow-ball top-20 left-[10%]" />
            <div className="glow-ball pink bottom-20 right-[10%]" />

            <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[--glass-bg] border border-[--glass-border] mb-6">
                        <span className="w-2 h-2 rounded-full bg-[--primary-cyan] animate-pulse"></span>
                        <span className="text-xs font-semibold tracking-wide uppercase text-[--primary-cyan]">The Future of Hiring</span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                        Your AI <br />
                        <span className="text-gradient">Recruiting Co-Pilot</span>
                    </h1>

                    <p className="text-xl text-[--text-secondary] mb-8 leading-relaxed max-w-lg">
                        Source candidates, intelligently shortlist them, and conduct first-round interviews using autonomous AI agents. Keep humans in control, but remove the manual grind.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mb-12">
                        <button className="btn-primary">
                            Book a Demo <ArrowRight size={18} />
                        </button>
                        <button className="btn-secondary">
                            See HireStack in Action
                        </button>
                    </div>

                    <div className="flex items-center gap-6 text-sm font-medium text-[--text-secondary]">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-[--primary-cyan]" />
                            <span>Sourcing</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-[--primary-cyan]" />
                            <span>Shortlisting</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-[--primary-cyan]" />
                            <span>AI Interviews</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    {/* Abstract UI representation */}
                    <div className="relative z-10 card-glass border-[--glass-border] rounded-2xl p-6 shadow-2xl bg-[#0a0a1a]/80">
                        <div className="flex items-center justify-between mb-6 border-b border-[--glass-border] pb-4">
                            <div>
                                <h3 className="font-semibold text-lg">Senior Product Designer</h3>
                                <p className="text-sm text-[--text-secondary]">Shortlist Status • Active</p>
                            </div>
                            <div className="px-3 py-1 text-xs font-bold bg-[--primary-cyan]/10 text-[--primary-cyan] rounded-full">
                                AI Analyzing...
                            </div>
                        </div>

                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-[--glass-bg] transition-colors cursor-pointer border border-transparent hover:border-[--glass-border]">
                                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold">
                                        JD
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-1">
                                            <span className="font-medium text-sm">Candidate #{420 + i}</span>
                                            <span className="text-xs font-bold text-[--primary-pink]">{98 - i * 2}% Match</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-[--primary-cyan] to-[--primary-pink]" style={{ width: `${98 - i * 2}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 pt-4 border-t border-[--glass-border] flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[--primary-cyan]/20 flex items-center justify-center text-[--primary-cyan]">
                                <Bot size={16} />
                            </div>
                            <p className="text-xs text-[--text-secondary]">
                                "I've interviewed 12 candidates. Top 3 have strong portfolio alignment."
                            </p>
                        </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-[--primary-pink] to-purple-600 rounded-2xl rotate-12 opacity-50 blur-xl"></div>
                    <div className="absolute -bottom-5 -left-5 w-32 h-32 bg-[--primary-cyan] rounded-full opacity-20 blur-2xl"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
