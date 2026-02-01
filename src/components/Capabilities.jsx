import React from 'react';
import { Globe, UserCheck, MessageSquare, BarChart3, LayoutDashboard, Plug } from 'lucide-react';
import { motion } from 'framer-motion';

const Capabilities = () => {
    const capabilities = [
        {
            icon: <Globe size={24} />,
            title: "AI Sourcing",
            desc: "Scours professional networks and databases to find hidden gems that match your criteria."
        },
        {
            icon: <UserCheck size={24} />,
            title: "Smart Shortlisting",
            desc: "Instantly ranks thousands of applicants based on skills, experience, and potential."
        },
        {
            icon: <MessageSquare size={24} />,
            title: "AI Interviews",
            desc: "Conducts natural language first-round interviews to assess soft skills and technical knowledge."
        },
        {
            icon: <BarChart3 size={24} />,
            title: "Structured Scoring",
            desc: "Provides objective, bias-aware scores and summaries for every interaction."
        },
        {
            icon: <LayoutDashboard size={24} />,
            title: "Recruiter Dashboard",
            desc: "A central command center to oversee agents, review shortlists, and manage the pipeline."
        },
        {
            icon: <Plug size={24} />,
            title: "ATS Integration",
            desc: "Seamlessly connects with your existing stack (Greenhouse, Lever, Ashby, etc)."
        }
    ];

    return (
        <section id="capabilities" className="section-padding bg-[#03030a]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Core <span className="text-gradient">Capabilities</span></h2>
                    <p className="text-[--text-secondary] max-w-2xl mx-auto">
                        Everything you need to automate the top-of-funnel and focus on closing candidates.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {capabilities.map((cap, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-6 rounded-2xl bg-[--glass-bg] border border-[--glass-border] hover:border-[--primary-cyan]/50 hover:bg-[--glass-bg]/80 transition-all group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[--primary-cyan]/20 to-blue-500/20 flex items-center justify-center text-[--primary-cyan] mb-6 group-hover:scale-110 transition-transform">
                                {cap.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{cap.title}</h3>
                            <p className="text-[--text-secondary] text-sm">
                                {cap.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Capabilities;
