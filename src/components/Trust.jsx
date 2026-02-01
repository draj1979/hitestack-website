import React from 'react';
import { ShieldCheck, Eye, Lock } from 'lucide-react';

const Trust = () => {
    return (
        <section className="section-padding bg-[--bg-card] border-y border-[--glass-border]">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-2xl md:text-4xl font-bold mb-12">Trust, Fairness & Human Oversight</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-[--glass-bg] flex items-center justify-center text-[--primary-cyan] mb-4">
                            <ShieldCheck size={32} />
                        </div>
                        <h3 className="text-lg font-bold mb-2">Human-Approved</h3>
                        <p className="text-[--text-secondary] text-sm max-w-xs">
                            AI assists, but humans decide. We empower recruiters with data, never replacing their judgment.
                        </p>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-[--glass-bg] flex items-center justify-center text-[--primary-cyan] mb-4">
                            <Eye size={32} />
                        </div>
                        <h3 className="text-lg font-bold mb-2">Transparent Evaluation</h3>
                        <p className="text-[--text-secondary] text-sm max-w-xs">
                            Clear, explainable scoring criteria. See exactly why a candidate was shortlisted.
                        </p>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-[--glass-bg] flex items-center justify-center text-[--primary-cyan] mb-4">
                            <Lock size={32} />
                        </div>
                        <h3 className="text-lg font-bold mb-2">Secure & Compliant</h3>
                        <p className="text-[--text-secondary] text-sm max-w-xs">
                            Enterprise-grade security standards handling candidate data with utmost privacy.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Trust;
