import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Briefcase, ChevronRight, UploadCloud, Link as LinkIcon, X } from 'lucide-react';
import { parseFile } from '../utils/fileParser';

const InputZone = ({ onAnalyze }) => {
    // --- State for Resume ---
    const [resumeText, setResumeText] = useState('');
    const [resumeFile, setResumeFile] = useState(null);

    // --- State for JD ---
    const [jdText, setJdText] = useState('');
    const [jdMode, setJdMode] = useState('text'); // 'text' (default/paste) or 'link'
    const [jdLink, setJdLink] = useState('');

    const [isParsing, setIsParsing] = useState(false);
    const [error, setError] = useState('');

    // --- Persistence ---
    useEffect(() => {
        const savedResume = localStorage.getItem('rolefit_resume_text');
        const savedJd = localStorage.getItem('rolefit_jd_text');
        if (savedResume) setResumeText(savedResume);
        if (savedJd) setJdText(savedJd);
    }, []);

    useEffect(() => {
        localStorage.setItem('rolefit_resume_text', resumeText);
    }, [resumeText]);

    useEffect(() => {
        localStorage.setItem('rolefit_jd_text', jdText);
    }, [jdText]);

    // --- Handlers ---

    const handleResumeFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsParsing(true);
        setResumeFile(file);
        try {
            const text = await parseFile(file);
            setResumeText(text);
            setError('');
        } catch (err) {
            setError(err.message || "Failed to parse resume file.");
            setResumeFile(null);
        } finally {
            setIsParsing(false);
        }
    };

    const clearResume = () => {
        setResumeText('');
        setResumeFile(null);
    };

    const handleJdLinkFetch = async () => {
        // NOTE: Client-side fetching of external URLs usually fails due to CORS.
        // In a real app, this needs a backend proxy.
        // We will attempt a fetch, but likely fallback to a mock for demo or suggest copy-paste.
        if (!jdLink) return;

        setIsParsing(true);
        try {
            // Attempt fetch - this will likely fail for most sites due to CORS unless using a proxy
            // Simulating a fetch failure/mock for this demo environment if real fetch fails
            try {
                // Use allorigins as a CORS proxy for client-side fetching
                const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(jdLink)}`;
                const res = await fetch(proxyUrl);
                if (!res.ok) throw new Error("Network Error");
                const text = await res.text();

                // Naive extraction: try to get main content or body
                const doc = new DOMParser().parseFromString(text, 'text/html');
                // Try to find common job board content containers or fallback to body
                const content = doc.querySelector('main') || doc.querySelector('article') || doc.body;
                const cleanedText = content.innerText.replace(/\s+/g, ' ').trim();

                // Validation: Check for common WAF/Bot block messages
                const lowerText = cleanedText.toLowerCase();
                const errorPhrases = ['access denied', 'security check', 'permission', 'captcha', '403 forbidden', 'waf', 'shield'];
                const isBlocked = errorPhrases.some(phrase => lowerText.includes(phrase) && lowerText.length < 500);

                if (isBlocked || cleanedText.length < 50) {
                    throw new Error("Site blocked automated access (Anti-Bot).");
                }

                setJdText(cleanedText);
            } catch (fetchErr) {
                console.warn("Fetch failed or blocked:", fetchErr);
                setError("Could not read this link (Site is protected). Please copy-paste the JD text manually.");
            }
        } catch (err) {
            setError("Failed to fetch JD link.");
        } finally {
            setIsParsing(false);
        }
    };

    const handleAnalyze = () => {
        if (!resumeText.trim()) {
            setError('Please provide your Resume.');
            return;
        }
        if (!jdText.trim()) {
            setError('Please provide the Job Description.');
            return;
        }
        setError('');
        onAnalyze(resumeText, jdText);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-5xl mx-auto"
        >
            <div className="grid md:grid-cols-2 gap-8 mb-8">

                {/* --- LEFT: RESUME INPUT --- */}
                <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-indigo-500/50 transition-all group flex flex-col h-[420px] overflow-hidden">
                    <div className="p-4 border-b border-slate-700/50 bg-slate-800/80 flex justify-between items-center">
                        <div className="flex items-center gap-2 text-indigo-300">
                            <FileText size={18} />
                            <h3 className="font-semibold">Your Resume</h3>
                        </div>
                        {resumeText && (
                            <button onClick={clearResume} className="text-xs text-slate-500 hover:text-red-400 flex items-center gap-1">
                                <X size={12} /> Clear
                            </button>
                        )}
                    </div>

                    <div className="relative flex-1 p-6">
                        {/* File Upload Overlay if Empty */}
                        {!resumeText && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-6 z-10 bg-slate-800/50 backdrop-blur-sm transition-opacity hover:bg-slate-800/30">
                                <UploadCloud size={48} className="mb-4 text-indigo-400 opacity-80" />
                                <p className="text-sm mb-4">Drag & drop PDF/DOCX or</p>
                                <label className="cursor-pointer px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors">
                                    Browse File
                                    <input type="file" accept=".pdf,.docx,.txt" className="hidden" onChange={handleResumeFileUpload} />
                                </label>
                                <div className="mt-4 text-xs">or paste text directly below</div>
                            </div>
                        )}

                        <textarea
                            value={resumeText}
                            onChange={(e) => setResumeText(e.target.value)}
                            placeholder="Paste your resume content here..."
                            className="w-full h-full bg-slate-900/30 rounded-xl p-4 text-slate-300 focus:outline-none resize-none text-sm leading-relaxed scrollbar-thin scrollbar-thumb-slate-700 border border-transparent focus:border-indigo-500/30 transition-colors"
                        />
                        {isParsing && (
                            <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center z-20">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                            </div>
                        )}
                    </div>
                    {resumeFile && (
                        <div className="px-4 py-2 bg-indigo-900/20 text-indigo-300 text-xs flex justify-between">
                            <span>File: {resumeFile.name}</span>
                        </div>
                    )}
                </div>

                {/* --- RIGHT: JD INPUT --- */}
                <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-pink-500/50 transition-all group flex flex-col h-[420px] overflow-hidden">
                    <div className="p-4 border-b border-slate-700/50 bg-slate-800/80 flex justify-between items-center">
                        <div className="flex items-center gap-2 text-pink-300">
                            <Briefcase size={18} />
                            <h3 className="font-semibold">Job Description</h3>
                        </div>
                        <div className="flex bg-slate-900/50 rounded-lg p-1 gap-1">
                            <button
                                onClick={() => setJdMode('text')}
                                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${jdMode === 'text' ? 'bg-pink-600 text-white' : 'text-slate-400 hover:text-white'}`}
                            >
                                Text
                            </button>
                            <button
                                onClick={() => setJdMode('link')}
                                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${jdMode === 'link' ? 'bg-pink-600 text-white' : 'text-slate-400 hover:text-white'}`}
                            >
                                Link
                            </button>
                        </div>
                    </div>

                    <div className="relative flex-1 p-6 flex flex-col">
                        {jdMode === 'link' ? (
                            <div className="flex flex-col justify-center h-full">
                                <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 mb-4 focus-within:border-pink-500 transition-colors">
                                    <LinkIcon size={16} className="text-slate-400" />
                                    <input
                                        type="text"
                                        value={jdLink}
                                        onChange={(e) => setJdLink(e.target.value)}
                                        placeholder="https://linkedin.com/jobs/..."
                                        className="bg-transparent w-full text-sm text-white focus:outline-none"
                                    />
                                </div>
                                <button
                                    onClick={handleJdLinkFetch}
                                    className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium rounded-xl transition-colors mb-4"
                                >
                                    Fetch Description
                                </button>
                                <p className="text-xs text-slate-500 text-center px-4">
                                    Note: Some sites block automated access. If fetching fails, copy-paste the text.
                                </p>
                            </div>
                        ) : (
                            <textarea
                                value={jdText}
                                onChange={(e) => setJdText(e.target.value)}
                                placeholder="Paste the job description here..."
                                className="w-full h-full bg-slate-900/30 rounded-xl p-4 text-slate-300 focus:outline-none resize-none text-sm leading-relaxed border border-transparent focus:border-pink-500/30 transition-colors"
                            />
                        )}
                    </div>
                </div>

            </div>

            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-red-400 text-center mb-6 text-sm bg-red-400/10 py-2 px-4 rounded-lg inline-block mx-auto border border-red-400/20"
                    >
                        {error}
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="text-center">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAnalyze}
                    className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold rounded-full text-lg shadow-lg shadow-indigo-500/25 transition-all"
                >
                    Analyze Match
                    <ChevronRight size={20} />
                </motion.button>
            </div>
        </motion.div>
    );
};

export default InputZone;
