import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, RefreshCw } from 'lucide-react';

const ResultsDashboard = ({ results, onReset }) => {
    const { score, verdict, matches, missing } = results;

    const scoreColor = score > 80 ? 'text-green-400' : score > 50 ? 'text-yellow-400' : 'text-red-400';
    const scoreBorder = score > 80 ? 'border-green-500' : score > 50 ? 'border-yellow-500' : 'border-red-500';

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-4xl mx-auto"
        >
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-8 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-pink-500 to-indigo-500 opacity-50"></div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold text-slate-300 mb-2">Verdict</h2>
                        <div className={`text-4xl md:text-5xl font-extrabold ${scoreColor}`}>
                            {verdict}
                        </div>
                        <p className="text-slate-400 mt-2 text-sm">Based on keyword overlap</p>
                    </div>

                    <div className={`relative flex items-center justify-center w-32 h-32 rounded-full border-8 ${scoreBorder} bg-slate-900/50 shadow-2xl`}>
                        <div className="text-center">
                            <span className={`text-3xl font-bold ${scoreColor}`}>{score}%</span>
                            <span className="block text-[10px] text-slate-500 uppercase tracking-wider">Match</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Strengths */}
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-slate-900/50 border border-green-900/30 rounded-2xl p-6"
                >
                    <div className="flex items-center gap-3 mb-6 text-green-400 border-b border-green-900/30 pb-4">
                        <CheckCircle className="w-6 h-6" />
                        <h3 className="font-bold text-lg">Matched Keywords ({matches.length})</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {matches.length > 0 ? (
                            matches.map((item, idx) => (
                                <span key={idx} className="px-3 py-1 rounded-full bg-green-900/20 text-green-300 text-sm border border-green-900/50">
                                    {item}
                                </span>
                            ))
                        ) : (
                            <p className="text-slate-500 italic text-sm">No matches found.</p>
                        )}
                    </div>
                </motion.div>

                {/* Gaps */}
                <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-slate-900/50 border border-red-900/30 rounded-2xl p-6"
                >
                    <div className="flex items-center gap-3 mb-6 text-red-400 border-b border-red-900/30 pb-4">
                        <XCircle className="w-6 h-6" />
                        <h3 className="font-bold text-lg">Missing Keywords ({missing.length})</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {missing.length > 0 ? (
                            missing.map((item, idx) => (
                                <span key={idx} className="px-3 py-1 rounded-full bg-red-900/20 text-red-300 text-sm border border-red-900/50">
                                    {item}
                                </span>
                            ))
                        ) : (
                            <p className="text-slate-500 italic text-sm">No gaps found! Perfect!</p>
                        )}
                    </div>
                </motion.div>
            </div>

            <div className="mt-12 text-center">
                <button
                    onClick={onReset}
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                    <RefreshCw size={16} />
                    <span>Analyze New Role</span>
                </button>
            </div>
        </motion.div>
    );
};

export default ResultsDashboard;
