import React from 'react';
import { Bot, Sparkles, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Solution = () => {
    return (
        <section className="section-padding relative overflow-hidden">
            {/* Background Glow */}
            <div className="glow-ball top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Meet Your New <br />
                            <span className="text-gradient">Recruiting Superpower</span>
                        </h2>
                        <p className="text-[--text-secondary] text-lg mb-8">
                            HireStack isn't just an ATS upgrade. It's an intelligent layer of AI agents that work 24/7 to source, screen, and engage candidates, handing you only the best.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="mt-1 bg-[--primary-cyan]/20 p-2 rounded-lg text-[--primary-cyan] h-fit">
                                    <Bot size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">Autonomous Sourcing</h3>
                                    <p className="text-[--text-secondary]">AI agents scan multiple channels to find candidates that match your exact criteria, not just keywords.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="mt-1 bg-[--primary-pink]/20 p-2 rounded-lg text-[--primary-pink] h-fit">
                                    <Sparkles size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">Intelligent Interviews</h3>
                                    <p className="text-[--text-secondary]">Conduct structured first-round audio/video interviews with AI that probes for depth and skills.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="mt-1 bg-purple-500/20 p-2 rounded-lg text-purple-400 h-fit">
                                    <UserCheck size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">Human Decisions</h3>
                                    <p className="text-[--text-secondary]">You receive a ranked shortlist with interview summaries. You make the final call, every time.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="card-glass p-8 border-[--primary-cyan]/30 relative z-10">
                            <div className="flex items-center justify-between border-b border-[--glass-border] pb-6 mb-6">
                                <h3 className="font-bold text-xl">Mission Control</h3>
                                <div className="flex gap-2">
                                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="bg-[#050510] p-4 rounded-lg border border-[--glass-border] flex items-center justify-between">
                                    <span className="text-sm font-semibold">Sourcing Agent</span>
                                    <span className="text-xs text-[--primary-cyan] px-2 py-1 bg-[--primary-cyan]/10 rounded">Active</span>
                                </div>
                                <div className="bg-[#050510] p-4 rounded-lg border border-[--glass-border] flex items-center justify-between">
                                    <span className="text-sm font-semibold">Interviewer Agent</span>
                                    <span className="text-xs text-[--primary-cyan] px-2 py-1 bg-[--primary-cyan]/10 rounded">Interviewing (3)</span>
                                </div>
                                <div className="bg-[#050510] p-4 rounded-lg border border-[--glass-border] flex items-center justify-between">
                                    <span className="text-sm font-semibold">Ranking Engine</span>
                                    <span className="text-xs text-green-400 px-2 py-1 bg-green-400/10 rounded">Ready</span>
                                </div>
                            </div>

                            <div className="mt-8">
                                <div className="h-2 bg-[#050510] rounded-full overflow-hidden">
                                    <div className="h-full w-3/4 bg-gradient-to-r from-[--primary-cyan] to-[--primary-pink]"></div>
                                </div>
                                <p className="text-center text-xs text-[--text-secondary] mt-3">Pipeline Optimization: 75% Complete</p>
                            </div>
                        </div>

                        {/* Decorative behind */}
                        <div className="absolute top-10 -right-10 w-full h-full border border-[--primary-pink]/30 rounded-2xl -z-10"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Solution;
