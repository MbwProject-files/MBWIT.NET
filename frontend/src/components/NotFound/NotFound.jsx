import React from 'react';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../Header';
import Footer from '../Footer';

const NotFound = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-grow relative flex items-center justify-center overflow-hidden px-4 pt-32 pb-20 lg:pt-40 lg:pb-32">
                {/* Background Decorative Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

                <div className="relative z-10 text-center max-w-2xl w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        {/* Animated 404 Text */}
                        <motion.h1
                            whileHover={{ scale: 1.05, rotate: [-1, 1, -1] }}
                            transition={{ duration: 0.5 }}
                            className="text-[150px] md:text-[200px] font-black leading-none bg-clip-text text-transparent bg-gradient-to-b from-blue-600 to-blue-900 drop-shadow-2xl cursor-default select-none"
                        >
                            404
                        </motion.h1>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="mt-[-20px] md:mt-[-40px]"
                        >
                            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                                Page Not Found
                            </h2>
                            <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-md mx-auto leading-relaxed">
                                Oops! The page you're looking for has drifted into deep space. Let's get you back on track.
                            </p>
                        </motion.div>

                        {/* Action Buttons */}
                        <motion.div
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            <Link
                                to="/"
                                className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold transition-all hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 active:scale-95 group"
                            >
                                <Home size={20} className="transition-transform group-hover:scale-110" />
                                Back to Home
                            </Link>

                            <button
                                onClick={() => window.history.back()}
                                className="flex items-center gap-2 px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-full font-semibold transition-all hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-lg hover:-translate-y-1 active:scale-95 group"
                            >
                                <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
                                Go Back
                            </button>
                        </motion.div>

                        {/* Search Suggestion (Visual only for now) */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-16 pt-8 border-t border-gray-100"
                        >
                            <p className="text-sm text-gray-400 mb-4 uppercase tracking-widest font-medium">Looking for something else?</p>
                            <div className="relative max-w-sm mx-auto">
                                <input
                                    type="text"
                                    placeholder="Search our services..."
                                    className="w-full px-6 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all outline-none text-gray-700 shadow-inner"
                                />
                                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Floating Elements (Decorative) */}
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, 0]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[20%] right-[10%] hidden lg:block opacity-20"
                >
                    <div className="w-24 h-24 border-4 border-blue-500 rounded-2xl rotate-12" />
                </motion.div>

                <motion.div
                    animate={{
                        y: [0, 30, 0],
                        rotate: [0, -15, 0]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[20%] left-[10%] hidden lg:block opacity-20"
                >
                    <div className="w-20 h-20 border-4 border-purple-500 rounded-full" />
                </motion.div>
            </main>

            <Footer />
        </div>
    );
};

export default NotFound;
