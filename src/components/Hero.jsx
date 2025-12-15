import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles, Zap, Cpu } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen min-w-screen overflow-hidden bg-[#0a0a0f]">
            {/* Animated gradient background */}
            <div className="absolute inset-0">
                {/* Base gradient layer */}
                <div className="absolute inset-0 bg-linear-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0a0a0f]" />

                {/* Animated gradient orbs */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute top-20 -left-40 w-96 h-96 bg-linear-to-r from-blue-600/30 to-purple-600/30 rounded-full blur-3xl"
                />

                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                    }}
                    className="absolute bottom-20 -right-40 w-125 h-125 bg-linear-to-l from-purple-600/30 to-pink-600/30 rounded-full blur-3xl"
                />

                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.2, 0.3, 0.2],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-linear-to-r from-cyan-600/20 to-blue-600/20 rounded-full blur-3xl"
                />

                {/* Grid pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[100px_100px]" />

                {/* Vignette effect */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,15,0.8)_100%)]" />
            </div>

            <div className="hero relative max-w-7xl pt-10 mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-8rem)]">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-left space-y-8"
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 backdrop-blur-sm"
                        >
                            <Sparkles className="w-4 h-4 text-blue-400" />
                            <span className="text-blue-300 text-sm font-medium">Innovating Since 2020</span>
                        </motion.div>

                        {/* Main Heading */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                        >
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                                Transform Your{' '}
                                <span className="relative inline-block">
                                    <span className="relative z-10 bg-linear-to-r from-blue-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
                                        Digital Presence
                                    </span>
                                    <motion.span
                                        animate={{
                                            opacity: [0.5, 1, 0.5],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                        className="absolute -bottom-2 left-0 right-0 h-3 bg-linear-to-r from-blue-500/30 to-purple-500/30 blur-lg"
                                    />
                                </span>
                            </h1>
                        </motion.div>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl"
                        >
                            Sammunat LLC delivers cutting-edge software solutions and strategic business consulting to drive growth, innovation, and digital transformation for enterprises worldwide.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.8 }}
                            className="flex flex-wrap gap-4"
                        >
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group px-8 py-4 bg-linear-to-r from-blue-600/70 to-purple-600/70 text-white font-semibold rounded-xl flex items-center gap-2 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300"
                            >
                                <a href="#contact">Contact Now</a>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                            >
                                <a href="#services">Our Services</a>
                                
                            </motion.button>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.8 }}
                            className="flex flex-wrap gap-8 pt-4"
                        >
                            {[
                                { value: '150+', label: 'Projects' },
                                { value: '98%', label: 'Satisfaction' },
                                { value: '85+', label: 'Clients' }
                            ].map((stat, index) => (
                                <div key={index} className="flex flex-col">
                                    <span className="text-3xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                        {stat.value}
                                    </span>
                                    <span className="text-sm text-gray-500">{stat.label}</span>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Content - 3D Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="relative hidden lg:flex items-center justify-center"
                    >
                        <div className="relative w-full h-150 flex items-center justify-center">
                            {/* Central glow */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.3, 0.5, 0.3],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="absolute w-96 h-96 bg-linear-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
                            />


                            <div className="relative w-80 h-80">
                                {/* Right Content - 3D Card Stack */}
                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8 }}
                                    className="relative z-10"
                                >
                                    <div className="relative w-screen max-w-xl mx-auto pb-7">
                                        {/* Main Card */}
                                        <motion.div
                                            animate={{ y: [0, -10, 0] }}
                                            transition={{ duration: 3, repeat: Infinity }}
                                            className="relative bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 shadow-2xl w-full"
                                        >
                                            {/* Card Header */}
                                            <div className="flex items-center justify-between mb-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                                                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                                                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                                                </div>
                                                <div className="text-sm text-gray-400">Live Dashboard</div>
                                            </div>

                                            {/* Stats Grid */}
                                            <div className="grid grid-cols-2 gap-4 mb-6">
                                                {[
                                                    { label: 'Revenue Growth', value: '42%', change: '+12%' },
                                                    { label: 'User Engagement', value: '89%', change: '+8%' },
                                                    { label: 'Cost Reduction', value: '31%', change: '-15%' },
                                                    { label: 'Efficiency', value: '76%', change: '+23%' },
                                                ].map((stat, index) => (
                                                    <div
                                                        key={index}
                                                        className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/30"
                                                    >
                                                        <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                                                        <div className="text-sm text-gray-400 mb-1">{stat.label}</div>
                                                        <div className={`text-xs ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                                                            {stat.change} this month
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>


                                            {/* Status Indicator */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                                    <span className="text-sm text-gray-300">All Systems Operational</span>
                                                </div>
                                                <div className="text-xs text-gray-400">Updated just now</div>
                                            </div>
                                        </motion.div>

                                        {/* Floating Cards */}
                                        <motion.div
                                            animate={{ x: [-20, 20, -20] }}
                                            transition={{ duration: 4, repeat: Infinity }}
                                            className="absolute -top-15 -right-6 w-48 bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-700/50 p-4 shadow-xl"
                                        >
                                            <div className="text-sm font-semibold mb-2">Real-time Analytics</div>
                                            <div className="text-2xl font-bold gradient-text">1.2M+</div>
                                            <div className="text-xs text-gray-400">Active Users</div>
                                        </motion.div>

                                        <motion.div
                                            animate={{ x: [20, -20, 20] }}
                                            transition={{ duration: 5, repeat: Infinity }}
                                            className="absolute -bottom-15 -left-6 w-48 bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-700/50 p-4 shadow-xl"
                                        >
                                            <div className="text-sm font-semibold mb-2">Performance</div>
                                            <div className="text-2xl font-bold gradient-text">99.9%</div>
                                            <div className="text-xs text-gray-400">Uptime SLA</div>
                                        </motion.div>
                                    </div>
                                </motion.div>

                                {/* Floating particles */}
                                {[...Array(12)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{
                                            y: [0, -100, 0],
                                            x: [0, Math.sin(i) * 50, 0],
                                            opacity: [0, 1, 0],
                                        }}
                                        transition={{
                                            duration: 3 + Math.random() * 2,
                                            repeat: Infinity,
                                            delay: i * 0.3,
                                            ease: "easeInOut"
                                        }}
                                        className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-400 rounded-full blur-sm"
                                        style={{
                                            left: `${50 + Math.cos(i * 30) * 40}%`,
                                            top: `${50 + Math.sin(i * 30) * 40}%`,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                >
                    <a href="#about" className="flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors group">
                        <span className="text-xs font-medium">Scroll</span>
                        <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;