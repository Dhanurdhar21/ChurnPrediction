import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    FiTrendingUp, FiBarChart2, FiPieChart, FiActivity,
    FiArrowRight, FiZap, FiShield, FiBell,
} from 'react-icons/fi'
import { BsGraphUp, BsLightningCharge } from 'react-icons/bs'

const TITLE = 'Customer Churn Prediction System'
const SUBTITLE = 'Predict. Retain. Grow.'

const FLOATING_ICONS = [
    { Icon: FiTrendingUp, size: 28, top: '10%', left: '8%', delay: 0, duration: 7 },
    { Icon: FiBarChart2, size: 36, top: '20%', right: '10%', delay: 1.5, duration: 8 },
    { Icon: FiPieChart, size: 24, top: '65%', left: '5%', delay: 0.8, duration: 6 },
    { Icon: FiActivity, size: 32, bottom: '15%', right: '8%', delay: 2, duration: 9 },
    { Icon: BsGraphUp, size: 22, top: '40%', left: '3%', delay: 1, duration: 7.5 },
    { Icon: BsLightningCharge, size: 26, top: '80%', left: '15%', delay: 2.5, duration: 6.5 },
    { Icon: FiZap, size: 20, top: '15%', left: '35%', delay: 3, duration: 8.5 },
    { Icon: FiShield, size: 28, bottom: '25%', right: '5%', delay: 0.5, duration: 7 },
    { Icon: FiBell, size: 20, top: '55%', right: '4%', delay: 1.8, duration: 6 },
]

const FEATURES = [
    { icon: FiZap, label: 'Real-time Predictions', desc: 'Instant ML-powered churn scores' },
    { icon: FiShield, label: 'High Accuracy', desc: '94.7% model accuracy' },
    { icon: FiTrendingUp, label: 'Trend Analytics', desc: 'Monthly & yearly trend insights' },
    { icon: FiBarChart2, label: 'Risk Segmentation', desc: 'Low / Medium / High risk tiers' },
]

export default function LandingPage() {
    const navigate = useNavigate()
    const [displayedTitle, setDisplayedTitle] = useState('')
    const [showSubtitle, setShowSubtitle] = useState(false)
    const [showContent, setShowContent] = useState(false)

    useEffect(() => {
        let i = 0
        const interval = setInterval(() => {
            if (i < TITLE.length) {
                setDisplayedTitle(TITLE.slice(0, i + 1))
                i++
            } else {
                clearInterval(interval)
                setTimeout(() => setShowSubtitle(true), 200)
                setTimeout(() => setShowContent(true), 600)
            }
        }, 45)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="relative min-h-screen overflow-hidden" style={{ backgroundColor: '#0f0f18' }}>
            {/* Floating background icons */}
            {FLOATING_ICONS.map(({ Icon, size, delay, duration, ...pos }, idx) => (
                <motion.div
                    key={idx}
                    className="absolute pointer-events-none"
                    style={{ ...pos, color: '#6c63ff', opacity: 0.12 }}
                    animate={{
                        y: [0, -22, 0],
                        rotate: [0, 8, 0],
                        opacity: [0.08, 0.20, 0.08],
                    }}
                    transition={{
                        duration,
                        delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                >
                    <Icon size={size} />
                </motion.div>
            ))}

            {/* Radial gradient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(108,99,255,0.15) 0%, transparent 70%)',
                }}
            />

            {/* Main content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
                    style={{ background: 'rgba(108,99,255,0.15)', color: '#8b85ff', border: '1px solid rgba(108,99,255,0.3)' }}
                >
                    <FiZap size={14} />
                    AI-Powered Customer Analytics Platform
                </motion.div>

                {/* Title */}
                <h1
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 tracking-tight"
                    style={{ color: '#e8e6f0', minHeight: '2em' }}
                >
                    {displayedTitle}
                    <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-1 ml-1 align-middle"
                        style={{ height: '0.85em', background: '#6c63ff', borderRadius: '2px', verticalAlign: 'baseline' }}
                    />
                </h1>

                {/* Subtitle */}
                <AnimatePresence>
                    {showSubtitle && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-2xl sm:text-3xl font-light mb-4 tracking-widest"
                            style={{ color: '#8b85ff' }}
                        >
                            {SUBTITLE}
                        </motion.p>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {showSubtitle && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-base sm:text-lg max-w-xl mx-auto mb-10"
                            style={{ color: '#9090b0' }}
                        >
                            Harness the power of machine learning to identify at-risk customers
                            before they leave — and take action that keeps them.
                        </motion.p>
                    )}
                </AnimatePresence>

                {/* CTA Buttons */}
                <AnimatePresence>
                    {showContent && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="flex flex-col sm:flex-row gap-4 mb-20"
                        >
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => navigate('/login')}
                                className="gradient-btn flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-base shadow-lg"
                            >
                                Get Started Free
                                <FiArrowRight size={18} />
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.04, backgroundColor: 'rgba(108,99,255,0.12)' }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => navigate('/login')}
                                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base border-2 transition-all"
                                style={{ borderColor: '#6c63ff', color: '#8b85ff', background: 'transparent' }}
                            >
                                View Dashboard Demo
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Feature cards */}
                <AnimatePresence>
                    {showContent && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl w-full"
                        >
                            {FEATURES.map(({ icon: Icon, label, desc }, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(108,99,255,0.2)' }}
                                    className="p-4 rounded-2xl text-left transition-all"
                                    style={{
                                        background: 'rgba(22, 33, 62, 0.8)',
                                        border: '1px solid rgba(108,99,255,0.15)',
                                        backdropFilter: 'blur(10px)',
                                    }}
                                >
                                    <div
                                        className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                                        style={{ background: 'rgba(108,99,255,0.15)' }}
                                    >
                                        <Icon size={18} color="#8b85ff" />
                                    </div>
                                    <p className="text-sm font-semibold mb-1" style={{ color: '#e8e6f0' }}>{label}</p>
                                    <p className="text-xs" style={{ color: '#9090b0' }}>{desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
                <svg viewBox="0 0 1440 60" style={{ display: 'block', width: '100%' }}>
                    <path
                        d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
                        fill="rgba(108,99,255,0.08)"
                    />
                </svg>
            </div>
        </div>
    )
}
