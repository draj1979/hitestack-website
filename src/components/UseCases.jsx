import React from 'react';
// Imports removed as icons are SVG inlined

const UseCases = () => {
    // Manually defining simple SVGs for icons if imports fail or just use Lucide standard names 
    // Lucide names: Rocket, Terminal, Zap, Building2

    return (
        <section id="use-cases" className="section-padding bg-[--bg-card]">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Built for <span className="text-gradient">Every Scale</span></h2>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Card 1 */}
                    <div className="p-8 rounded-2xl bg-[#050510] border border-[--glass-border] flex flex-col md:flex-row gap-6 items-start">
                        <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400 shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.1 2-1 2-1" /><path d="M12 15v5s3.03-.55 4-2c1.1-1.62 1-2 1-2" /></svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">High-Volume Hiring</h3>
                            <p className="text-[--text-secondary]">Perfect for retail, support, and sales roles. Screen thousands of applicants in minutes, not months.</p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="p-8 rounded-2xl bg-[#050510] border border-[--glass-border] flex flex-col md:flex-row gap-6 items-start">
                        <div className="p-3 bg-[--primary-cyan]/20 rounded-lg text-[--primary-cyan] shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Technical Roles</h3>
                            <p className="text-[--text-secondary]">AI agents can conduct preliminary technical quizzes and coding suitability checks.</p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="p-8 rounded-2xl bg-[#050510] border border-[--glass-border] flex flex-col md:flex-row gap-6 items-start">
                        <div className="p-3 bg-[--primary-pink]/20 rounded-lg text-[--primary-pink] shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Early-stage Startups</h3>
                            <p className="text-[--text-secondary]">Hire your core team fast without a dedicated HR department. Let AI handle the legwork.</p>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="p-8 rounded-2xl bg-[#050510] border border-[--glass-border] flex flex-col md:flex-row gap-6 items-start">
                        <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400 shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /><path d="M10 6h4" /><path d="M10 10h4" /><path d="M10 14h4" /><path d="M10 18h4" /></svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Recruitment Agencies</h3>
                            <p className="text-[--text-secondary]">Manage multiple clients and pipelines simultaneously with an army of AI assistants.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UseCases;
