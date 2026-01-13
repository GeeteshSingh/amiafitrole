import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Layout from '../components/Layout';
import HeroSection from '../components/HeroSection';
import InputZone from '../components/InputZone';
import ResultsDashboard from '../components/ResultsDashboard';
import { analyzeFit } from '../utils/analyzeFit';

const Home = () => {
    const [step, setStep] = useState('LANDING'); // LANDING, INPUT, ANALYZING, RESULTS
    const [results, setResults] = useState(null);

    const startAnalysis = () => {
        setStep('INPUT');
    };

    const handleAnalyze = (resumeText, jdText) => {
        setStep('ANALYZING');

        // Fake "magic" processing time
        setTimeout(() => {
            const diagnosis = analyzeFit(resumeText, jdText);
            setResults(diagnosis);
            setStep('RESULTS');
        }, 2500);
    };

    const reset = () => {
        setStep('LANDING');
        setResults(null);
    };

    return (
        <Layout>
            <AnimatePresence mode="wait">
                {step === 'LANDING' && (
                    <motion.div
                        key="landing"
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <HeroSection onStart={startAnalysis} />
                    </motion.div>
                )}

                {step === 'INPUT' && (
                    <motion.div
                        key="input"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <InputZone onAnalyze={handleAnalyze} />
                    </motion.div>
                )}

                {step === 'ANALYZING' && (
                    <motion.div
                        key="analyzing"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-20"
                    >
                        <div className="relative w-24 h-24 mb-8">
                            <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
                            <div className="absolute inset-4 bg-indigo-500/20 rounded-full blur-xl animate-pulse"></div>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2 animate-pulse">Analyzing Fit...</h3>
                        <p className="text-slate-400">Extracting keywords & matching skills</p>
                    </motion.div>
                )}

                {step === 'RESULTS' && results && (
                    <motion.div
                        key="results"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <ResultsDashboard results={results} onReset={reset} />
                    </motion.div>
                )}
            </AnimatePresence>
        </Layout>
    );
};

export default Home;
