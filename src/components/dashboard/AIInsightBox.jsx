import React from 'react'
import { motion } from 'framer-motion'
import { FiZap } from 'react-icons/fi'

const insights = [
    { text: 'Churn increased by 8% in last quarter — high-charge customers churned 2× faster.', level: 'warning' },
    { text: 'Customers on Basic plans with tenure < 6 months are at highest risk (91% probability).', level: 'danger' },
    { text: 'Customers retained beyond 24 months show less than 25% churn probability.', level: 'positive' },
]

const levelStyles = {
    warning: { bg: 'rgba(244,162,97,0.1)', border: 'rgba(244,162,97,0.3)', dot: '#f4a261', text: '#e8e6f0' },
    danger: { bg: 'rgba(255,107,107,0.08)', border: 'rgba(255,107,107,0.25)', dot: '#ff6b6b', text: '#e8e6f0' },
    positive: { bg: 'rgba(42,157,143,0.08)', border: 'rgba(42,157,143,0.25)', dot: '#2a9d8f', text: '#e8e6f0' },
}

export default function AIInsightBox() {
    return (
        <div className="space-y-3">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
                <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(108,99,255,0.15)' }}
                >
                    <FiZap size={16} color="#8b85ff" />
                </div>
                <div>
                    <p className="text-sm font-semibold" style={{ color: '#e8e6f0' }}>AI Insights</p>
                    <p className="text-xs" style={{ color: '#9090b0' }}>Powered by ML model v2.3</p>
                </div>
            </div>

            {insights.map((item, i) => {
                const s = levelStyles[item.level]
                return (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.12 }}
                        className="flex items-start gap-3 p-3 rounded-xl border"
                        style={{ background: s.bg, borderColor: s.border }}
                    >
                        <div className="w-2 h-2 rounded-full mt-1 flex-shrink-0" style={{ background: s.dot }} />
                        <p className="text-xs leading-relaxed flex-1" style={{ color: '#c8c6d8' }}>{item.text}</p>
                    </motion.div>
                )
            })}
        </div>
    )
}
