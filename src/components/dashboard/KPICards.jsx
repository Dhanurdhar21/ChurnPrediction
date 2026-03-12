import React from 'react'
import { motion } from 'framer-motion'
import {
    FiUsers, FiAlertTriangle, FiTrendingDown, FiCpu,
    FiArrowUpRight, FiArrowDownRight,
} from 'react-icons/fi'
import { kpiData } from '../../data/dummyData'

const ICONS = {
    users: FiUsers,
    alert: FiAlertTriangle,
    'trending-down': FiTrendingDown,
    cpu: FiCpu,
}

export default function KPICards() {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiData.map((kpi, i) => {
                const Icon = ICONS[kpi.icon]
                const isPositive = kpi.changeType === 'positive'
                const ChangeIcon = isPositive ? FiArrowUpRight : FiArrowDownRight
                return (
                    <motion.div
                        key={kpi.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="kpi-card rounded-2xl p-5 shadow-sm"
                        style={{ background: '#16213e', border: '1px solid #2a2a45' }}
                    >
                        {/* Icon badge */}
                        <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                            style={{ background: kpi.bgColor }}
                        >
                            <Icon size={20} color={kpi.color} />
                        </div>
                        {/* Value */}
                        <p className="text-2xl font-extrabold mb-1" style={{ color: '#e8e6f0' }}>
                            {kpi.value}
                        </p>
                        {/* Label */}
                        <p className="text-xs font-medium mb-3" style={{ color: '#9090b0' }}>
                            {kpi.label}
                        </p>
                        {/* Change */}
                        <div
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
                            style={{
                                background: isPositive ? 'rgba(42,157,143,0.15)' : 'rgba(255,107,107,0.15)',
                                color: isPositive ? '#2a9d8f' : '#ff6b6b',
                            }}
                        >
                            <ChangeIcon size={11} />
                            {kpi.change} this month
                        </div>
                    </motion.div>
                )
            })}
        </div>
    )
}
