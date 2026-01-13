import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = ({ onStart }) => {
    return (
        <div className="text-center py-10">
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-indigo-300 text-sm mb-6">
                    <Sparkles size={16} />
                    <span>Stop guessing. Start knowing.</span>
                </div>

                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                    Is your resume ready <br />
                    <span className="text-indigo-400">for the dream job?</span>
                </h2>

                <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                    Paste your resume and the job description. We'll analyze keywords, identify gaps, and give you a fit score instantly.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStart}
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full text-lg shadow-lg shadow-indigo-500/30 transition-all"
                >
                    Check My Fit
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
            </motion.div>
        </div>
    );
};

export default HeroSection;
