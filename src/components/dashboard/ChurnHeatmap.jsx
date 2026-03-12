import React, { useState } from 'react'
import { heatmapData } from '../../data/dummyData'

function getColor(value) {
    if (value < 0.33) {
        const t = value / 0.33
        return `rgba(42, 157, 143, ${0.2 + t * 0.6})`
    } else if (value < 0.66) {
        const t = (value - 0.33) / 0.33
        return `rgba(244, 162, 97, ${0.3 + t * 0.6})`
    } else {
        const t = (value - 0.66) / 0.34
        return `rgba(255, 107, 107, ${0.4 + t * 0.55})`
    }
}

function getTextColor(value) {
    return value > 0.4 ? '#ffffff' : '#c8c6d8'
}

export default function ChurnHeatmap() {
    const [hovered, setHovered] = useState(null)
    const { tenureBuckets, chargeBuckets, values } = heatmapData

    return (
        <div>
            {/* Y-axis label */}
            <div className="flex gap-2 items-start">
                <div className="flex flex-col justify-center items-center pt-6 pr-1" style={{ minWidth: 20 }}>
                    <span
                        className="text-xs font-medium"
                        style={{ writingMode: 'vertical-rl', color: '#9090b0', transform: 'rotate(180deg)', letterSpacing: 1 }}
                    >
                        Monthly Charges
                    </span>
                </div>

                <div className="flex-1 overflow-x-auto">
                    {/* X-axis header */}
                    <div className="flex mb-1 pl-12">
                        {tenureBuckets.map((t, i) => (
                            <div key={i} className="flex-1 text-center text-xs" style={{ color: '#9090b0', minWidth: 42 }}>{t}</div>
                        ))}
                    </div>

                    {/* Grid rows */}
                    {chargeBuckets.map((charge, ci) => (
                        <div key={ci} className="flex items-center mb-1">
                            <div className="text-xs text-right pr-2 flex-shrink-0" style={{ color: '#9090b0', width: 44 }}>{charge}</div>
                            {tenureBuckets.map((tenure, ti) => {
                                const val = values[ci][ti]
                                const isHov = hovered?.ci === ci && hovered?.ti === ti
                                return (
                                    <div
                                        key={ti}
                                        className="flex-1 flex items-center justify-center rounded-md cursor-pointer transition-all"
                                        style={{
                                            minWidth: 42,
                                            height: 34,
                                            background: getColor(val),
                                            color: getTextColor(val),
                                            fontSize: 11,
                                            fontWeight: 600,
                                            transform: isHov ? 'scale(1.1)' : 'scale(1)',
                                            zIndex: isHov ? 10 : 1,
                                            position: 'relative',
                                            margin: '0 1px',
                                            boxShadow: isHov ? '0 4px 12px rgba(0,0,0,0.4)' : 'none',
                                        }}
                                        onMouseEnter={() => setHovered({ ci, ti, val })}
                                        onMouseLeave={() => setHovered(null)}
                                        title={`Tenure: ${tenure} | Charges: ${charge} | Churn: ${(val * 100).toFixed(0)}%`}
                                    >
                                        {(val * 100).toFixed(0)}%
                                    </div>
                                )
                            })}
                        </div>
                    ))}

                    {/* X-axis label */}
                    <div className="text-center text-xs mt-2 pl-12" style={{ color: '#9090b0' }}>
                        Customer Tenure
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-3 mt-3 justify-center">
                <span className="text-xs" style={{ color: '#9090b0' }}>Low Risk</span>
                <div
                    className="h-2 w-32 rounded-full"
                    style={{ background: 'linear-gradient(to right, rgba(42,157,143,0.6), rgba(244,162,97,0.8), rgba(255,107,107,0.95))' }}
                />
                <span className="text-xs" style={{ color: '#9090b0' }}>High Risk</span>
            </div>
        </div>
    )
}
