import React from 'react';

const WhyHireStack = () => {
    return (
        <section id="why-hirestack" className="section-padding relative">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Why <span className="text-gradient">HireStack?</span></h2>
                    <p className="text-[--text-secondary] text-lg mb-8">
                        The traditional hiring process is slow, biased, and inefficient. We're changing the game.
                    </p>

                    <ul className="space-y-4">
                        {[
                            "5x Faster Hiring Cycles",
                            "Reduce Recruiter Workload by 70%",
                            "Consistent, Unbiased Screening",
                            "Higher Quality Candidate Pipeline",
                            "Scalable from 1 to 1000 Hires"
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-[--primary-pink]/20 text-[--primary-pink] flex items-center justify-center text-xs">✓</span>
                                <span className="font-medium">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="relative">
                    {/* Visual representation of speed/efficiency */}
                    <div className="card-glass p-8 bg-[--bg-card]">
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-[--text-secondary]">Traditional Time-to-Hire</span>
                                    <span className="text-red-400">45 Days</span>
                                </div>
                                <div className="h-2 bg-slate-800 rounded-full">
                                    <div className="h-full w-full bg-red-400/50 rounded-full"></div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-white font-bold">HireStack Time-to-Hire</span>
                                    <span className="text-[--primary-cyan] font-bold">7 Days</span>
                                </div>
                                <div className="h-2 bg-slate-800 rounded-full relative overflow-hidden">
                                    <div className="h-full w-[15%] bg-[--primary-cyan] rounded-full absolute top-0 left-0 shadow-[0_0_10px_var(--primary-cyan)]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyHireStack;
