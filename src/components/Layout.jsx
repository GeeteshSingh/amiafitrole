import React from 'react';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
            {/* Background Decor */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] bg-pink-600/20 rounded-full blur-3xl opacity-20"></div>
                <div className="absolute bottom-[5%] left-[20%] w-[30%] h-[30%] bg-blue-500/10 rounded-full blur-3xl opacity-30"></div>
            </div>

            {/* Content */}
            <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 container mx-auto px-4 py-8 md:py-16 max-w-4xl"
            >
                <header className="mb-12 text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-pink-400 tracking-tight mb-2">
                        Am I Fit For Role?
                    </h1>
                    <p className="text-slate-400 text-sm md:text-lg">
                        AI-powered Resume vs. JD Analyzer
                    </p>
                </header>

                {children}

                <footer className="mt-20 text-center text-slate-600 text-xs">
                    <p>© {new Date().getFullYear()} Am I Fit For Role? • Built for Job Hunters</p>
                </footer>
            </motion.main>
        </div>
    );
};

export default Layout;
