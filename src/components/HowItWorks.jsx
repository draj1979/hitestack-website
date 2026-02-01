import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
    const steps = [
        {
            num: "01",
            title: "Define Role & Criteria",
            desc: "Input your job description and qualification criteria. Set the behavioral and technical parameters for the AI."
        },
        {
            num: "02",
            title: "Agents Source & Screen",
            desc: "Our AI agents scour the web to find matches, reach out, and conduct initial resume screening automatically."
        },
        {
            num: "03",
            title: "AI First-Round Interview",
            desc: "Qualified candidates are invited to a conversational AI interview that assesses fit, skills, and communication."
        },
        {
            num: "04",
            title: "Review & Hire",
            desc: "You receive a curated list of the top 5% candidates with detailed summaries. You take it from there."
        }
    ];

    return (
        <section id="how-it-works" className="section-padding relative">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
                    How <span className="text-gradient">HireStack</span> Works
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="relative"
                        >
                            <div className="text-6xl font-black text-[--glass-border] opacity-20 absolute -top-8 -left-2 select-none">
                                {step.num}
                            </div>
                            <div className="card-glass h-full pt-12 relative z-10 hover:-translate-y-2 transition-transform">
                                <div className="w-2 h-10 bg-gradient-to-b from-[--primary-cyan] to-transparent absolute top-0 left-6"></div>
                                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                                <p className="text-[--text-secondary] text-sm leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
