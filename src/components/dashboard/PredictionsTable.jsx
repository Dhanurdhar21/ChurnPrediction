import React from 'react'
import { motion } from 'framer-motion'
import { predictionsData } from '../../data/dummyData'

const RISK_STYLES = {
    High: { bg: 'rgba(255,107,107,0.15)', color: '#ff6b6b', dot: '#ff6b6b' },
    Medium: { bg: 'rgba(244,162,97,0.15)', color: '#f4a261', dot: '#f4a261' },
    Low: { bg: 'rgba(42,157,143,0.15)', color: '#2a9d8f', dot: '#2a9d8f' },
}

function ProbabilityBar({ value }) {
    const color = value >= 70 ? '#ff6b6b' : value >= 40 ? '#f4a261' : '#2a9d8f'
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full" style={{ background: '#2a2a45', minWidth: 60 }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: color }}
                />
            </div>
            <span className="text-xs font-semibold" style={{ color, minWidth: 30 }}>{value}%</span>
        </div>
    )
}

export default function PredictionsTable() {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
                <thead>
                    <tr style={{ borderBottom: '1px solid #2a2a45' }}>
                        {['Customer Name', 'Churn Probability', 'Risk Level', 'Date'].map(h => (
                            <th key={h} className="text-left py-3 px-4 text-xs font-semibold" style={{ color: '#9090b0' }}>
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {predictionsData.map((row, i) => {
                        const rs = RISK_STYLES[row.risk]
                        return (
                            <motion.tr
                                key={row.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="border-b transition-all"
                                style={{ borderColor: '#1e1e30' }}
                                onMouseEnter={e => e.currentTarget.style.background = '#1e1e30'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                                <td className="py-3 px-4">
                                    <div className="flex items-center gap-2.5">
                                        <div
                                            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                                            style={{ background: 'rgba(108,99,255,0.15)', color: '#8b85ff' }}
                                        >
                                            {row.name.charAt(0)}
                                        </div>
                                        <span className="text-sm font-medium" style={{ color: '#e8e6f0' }}>{row.name}</span>
                                    </div>
                                </td>
                                <td className="py-3 px-4" style={{ minWidth: 160 }}>
                                    <ProbabilityBar value={row.probability} />
                                </td>
                                <td className="py-3 px-4">
                                    <span
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                                        style={{ background: rs.bg, color: rs.color }}
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: rs.dot }} />
                                        {row.risk}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-sm" style={{ color: '#9090b0' }}>
                                    {new Date(row.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </td>
                            </motion.tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}
