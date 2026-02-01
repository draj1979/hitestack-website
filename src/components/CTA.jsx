import React from 'react';

const CTA = () => {
    return (
        <section className="py-24 relative overflow-hidden text-center">
            <div className="glow-ball top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-8">
                    Ready to modernization your <br />
                    <span className="text-gradient">Hiring Stack?</span>
                </h2>
                <p className="text-xl text-[--text-secondary] mb-10 max-w-2xl mx-auto">
                    Join forward-thinking companies using AI agents to hire better talent, faster.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button className="btn-primary text-lg px-8 py-3">
                        Book a Demo
                    </button>
                    <button className="btn-secondary text-lg px-8 py-3">
                        Start a Pilot
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
