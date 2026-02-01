import React from 'react';
import { Rocket, Linkedin, Twitter, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#020205] border-t border-[--glass-border] pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-[--glass-bg] flex items-center justify-center text-[--primary-cyan]">
                                <Rocket size={20} />
                            </div>
                            <span className="text-2xl font-bold tracking-tight">HireStack</span>
                        </div>
                        <p className="text-[--text-secondary] text-sm leading-relaxed mb-6">
                            The AI-powered hiring platform that acts as your recruiting co-pilot. Automate sourcing, screening, and scheduling while keeping humans in control.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-[--text-secondary] hover:text-white transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="text-[--text-secondary] hover:text-white transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-[--text-secondary] hover:text-white transition-colors"><Github size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Product</h4>
                        <ul className="space-y-4 text-sm text-[--text-secondary]">
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Sourcing Agents</a></li>
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">AI Interviews</a></li>
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Shortlisting</a></li>
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Integrations</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-[--text-secondary]">
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-[--text-secondary]">
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Responsible AI</a></li>
                            <li><a href="#" className="hover:text-[--primary-cyan] transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-[--glass-border] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[--text-secondary]">
                    <p>&copy; {new Date().getFullYear()} HireStack Inc. All rights reserved.</p>
                    <p className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        System Operational
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
