import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[--bg-dark]/80 backdrop-blur-md border-b border-[--glass-border]' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[--primary-cyan] to-[--primary-pink] flex items-center justify-center">
                        <Rocket size={20} className="text-white" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">HireStack</span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <a href="#how-it-works" className="text-sm font-medium text-[--text-secondary] hover:text-white transition-colors">How It Works</a>
                    <a href="#capabilities" className="text-sm font-medium text-[--text-secondary] hover:text-white transition-colors">Capabilities</a>
                    <a href="#use-cases" className="text-sm font-medium text-[--text-secondary] hover:text-white transition-colors">Use Cases</a>
                    <a href="#why-hirestack" className="text-sm font-medium text-[--text-secondary] hover:text-white transition-colors">Why HireStack</a>
                    <button className="btn-primary">
                        Book a Demo
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[--bg-dark] border-b border-[--glass-border]"
                    >
                        <div className="container px-6 py-6 flex flex-col gap-4">
                            <a href="#how-it-works" className="text-base font-medium text-[--text-secondary]" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
                            <a href="#capabilities" className="text-base font-medium text-[--text-secondary]" onClick={() => setMobileMenuOpen(false)}>Capabilities</a>
                            <a href="#use-cases" className="text-base font-medium text-[--text-secondary]" onClick={() => setMobileMenuOpen(false)}>Use Cases</a>
                            <a href="#why-hirestack" className="text-base font-medium text-[--text-secondary]" onClick={() => setMobileMenuOpen(false)}>Why HireStack</a>
                            <button className="btn-primary w-full justify-center">
                                Book a Demo
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
