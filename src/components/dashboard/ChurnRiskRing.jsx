import React from 'react'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { motion } from 'framer-motion'

export default function ChurnRiskRing({ value = 18.2 }) {
    const getColor = (v) => {
        if (v < 20) return '#2a9d8f'
        if (v < 40) return '#f4a261'
        return '#ff6b6b'
    }

    const color = getColor(value)
    const riskLabel = value < 20 ? 'Low Risk' : value < 40 ? 'Medium Risk' : 'High Risk'

    return (
        <div className="flex flex-col items-center gap-4">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 120, damping: 12 }}
                style={{ width: 160, height: 160 }}
            >
                <CircularProgressbar
                    value={value}
                    text={`${value}%`}
                    styles={buildStyles({
                        rotation: 0,
                        strokeLinecap: 'round',
                        textSize: '18px',
                        pathTransitionDuration: 1.5,
                        pathColor: color,
                        textColor: color,
                        trailColor: '#2a2a45',
                        backgroundColor: 'transparent',
                    })}
                />
            </motion.div>
            <div className="text-center">
                <p className="text-sm font-semibold" style={{ color: '#e8e6f0' }}>Overall Churn Risk</p>
                <span
                    className="inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ background: `${color}20`, color }}
                >
                    {riskLabel}
                </span>
                <p className="text-xs mt-2" style={{ color: '#9090b0' }}>Based on last 30 days</p>
            </div>
        </div>
    )
}
