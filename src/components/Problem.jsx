import React from 'react';
import { AlertCircle, Clock, FileWarning, SearchX } from 'lucide-react';
import { motion } from 'framer-motion';

const Problem = () => {
    const problems = [
        {
            icon: <FileWarning size={32} className="text-[--primary-pink]" />,
            title: "Application Overload",
            description: "Recruiters are drowning in resumes. High volume means low signal-to-noise ratio, making it impossible to review everyone fairly."
        },
        {
            icon: <Clock size={32} className="text-[--primary-pink]" />,
            title: "Screening Overhead",
            description: "Manual screening and scheduling take up 60% of a recruiter's week, leaving little time for high-value strategic work."
        },
        {
            icon: <SearchX size={32} className="text-[--primary-pink]" />,
            title: "Inconsistent Interviews",
            description: "First-round screenings vary by interviewer mood and bias, leading to missed quality candidates and bad hires."
        }
    ];

    return (
        <section className="section-padding bg-[--bg-dark] relative">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">The <span className="text-gradient">Hiring Problem</span></h2>
                    <p className="text-[--text-secondary] text-lg">
                        Modern hiring is broken. Talent acquisition teams are burnt out from manual tasks, while great candidates get lost in the noise.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {problems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="card-glass hover:bg-[--glass-border] transition-colors group"
                        >
                            <div className="mb-6 p-4 rounded-full bg-[--primary-pink]/10 inline-block group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                            <p className="text-[--text-secondary] leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Problem;
